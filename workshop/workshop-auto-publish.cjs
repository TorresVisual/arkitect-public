'use strict'
const fs = require('node:fs')
const { isDeepStrictEqual } = require('node:util')
const { validateLoadout } = require('./workshop-collection-validator.cjs')

const limit = 1024 * 1024
const fail = message => { throw new Error(message) }
const cleanText = (value, max, optional = false) => {
  if (typeof value !== 'string' || value.length > max || (!optional && !value.trim()) || /[\u0000-\u001f]/.test(value)) fail('Invalid title, creator name or description.')
  return value.trim()
}
function validateSubmission(body) {
  if (typeof body !== 'string' || body.length > 65536) fail('Submit one JSON collection in your issue description (maximum 65,536 characters).')
  let source = body.trim()
  const fenced = /^\x60\x60\x60(?:json)?\s*\r?\n([\s\S]*?)\r?\n\x60\x60\x60$/i.exec(source)
  if (fenced) source = fenced[1]
  let entry
  try { entry = JSON.parse(source) } catch { fail('Paste the complete generated collection JSON, not an issue number or a link.') }
  if (!entry || entry.kind !== 'collection' || Array.isArray(entry)) fail('Only complete skin collections are automatically published.')
  const id = cleanText(entry.id, 80)
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)) fail('Invalid submission ID.')
  const result = {
    id, title: cleanText(entry.title, 64), author: cleanText(entry.author, 40),
    description: cleanText(entry.description, 300, true), kind: 'collection',
    data: validateLoadout(entry.data)
  }
  if (!isDeepStrictEqual(result, entry)) fail('Invalid or non-portable fields. Generate a fresh submission in Arkitect.')
  if (result.title !== result.data.name) fail('Collection title does not match the saved name.')
  for (const name of [result.data.name, ...result.data.skins.map(s => s.name), ...(result.data.outfit ? [result.data.outfit.name] : [])]) cleanText(name, 64)
  return result
}

async function publish() {
  const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))
  const repo = process.env.GITHUB_REPOSITORY
  const token = process.env.GITHUB_TOKEN
  if (!token || !repo || !event.issue?.number) fail('Missing trusted workflow context.')
  const branch = event.repository.default_branch
  const number = event.issue.number
  const api = async (path, method = 'GET', body) => {
    const r = await fetch('https://api.github.com/repos/' + repo + path, {
      method, headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'Arkitect-Workshop', 'Content-Type': 'application/json' },
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    })
    if (!r.ok) { const e = new Error('GitHub API request failed (' + r.status + ').'); e.status = r.status; throw e }
    return r.json()
  }
  const issue = await api('/issues/' + number)
  if (issue.state !== 'open' || issue.user?.type === 'Bot' || !/^Workshop:/i.test(issue.title)) return
  const note = async message => {
    await api('/issues/' + number + '/comments', 'POST', { body: message })
  }
  let entry
  try {
    // Other design types remain manually moderated. Never fetch user-supplied links/files.
    let raw = issue.body?.trim() || ''
    const fenced = /^\x60\x60\x60(?:json)?\s*\r?\n([\s\S]*?)\r?\n\x60\x60\x60$/i.exec(raw)
    if (fenced) raw = fenced[1]
    let preview
    try { preview = JSON.parse(raw) } catch { /* The validator below reports the format error. */ }
    if (preview?.kind && preview.kind !== 'collection') return
    entry = validateSubmission(issue.body)
  } catch (e) {
    await note('Could not automatically publish this collection: ' + e.message + '\n\nEdit the issue with a fresh submission from Arkitect, or ask a moderator for help.')
    return
  }
  const path = '/contents/workshop/collections.json'
  async function getCatalog(file) {
    const info = await api('/contents/workshop/' + file + '?ref=' + encodeURIComponent(branch))
    const catalog = JSON.parse(Buffer.from(info.content, 'base64').toString('utf8'))
    if (catalog.version !== 1 || !Array.isArray(catalog.entries) || catalog.entries.some(e => !e || typeof e.id !== 'string')) fail('Catalog requires moderator repair.')
    return { info, catalog }
  }
  for (let attempt = 0; attempt < 5; attempt++) {
    const { info, catalog } = await getCatalog('collections.json')
    const { catalog: base } = await getCatalog('catalog.json')
    const existing = catalog.entries.find(e => e.id === entry.id || e.sourceIssue === number)
    if (existing) {
      const { sourceIssue, submittedBy, submittedAt, ...published } = existing
      if (isDeepStrictEqual(published, entry) && (!sourceIssue || sourceIssue === number)) {
        await note('This collection is already published. Refresh Arkitect to see it.')
        await api('/issues/' + number, 'PATCH', { state: 'closed' })
      } else {
        await note('This collection ID or issue has already been used. Ask a moderator before submitting again.')
      }
      return
    }
    const actor = issue.user.login
    const today = new Date().toISOString().slice(0, 10)
    const sameDay = catalog.entries.filter(e => e.submittedBy === actor && e.submittedAt?.startsWith(today)).length
    if (sameDay >= 5 || base.entries.some(e => e.id === entry.id)) {
      await note('Automatic publication limit reached or the submission ID is already in use. Please contact a moderator.')
      return
    }
    const next = { version: 1, entries: [...catalog.entries, { ...entry, sourceIssue: number, submittedBy: actor, submittedAt: new Date().toISOString() }] }
    const combined = {version: 1, entries: [...base.entries, ...next.entries]}
    const json = JSON.stringify(next, null, 2) + '\n'
    if (combined.entries.length > 500 || Buffer.byteLength(JSON.stringify(combined)) > limit || Buffer.byteLength(json) > limit) {
      await note('The Workshop catalog is full. A moderator must make room before publishing more designs.')
      return
    }
    try {
      // SHA compare-and-swap prevents concurrent submissions replacing one another.
      await api(path, 'PUT', {
        message: 'Auto-publish Workshop collection from issue #' + number,
        sha: info.sha, branch, content: Buffer.from(json).toString('base64')
      })
    } catch (e) {
      if ((e.status === 409 || e.status === 422) && attempt < 4) continue
      throw e
    }
    await note('Your collection has been automatically published and is now available under **Community Workshop  Discover  Skin collections**. Refresh the catalog in Arkitect.')
    await api('/issues/' + number, 'PATCH', { state: 'closed' })
    return
  }
}
module.exports = { validateSubmission, publish }
if (require.main === module) publish().catch(e => { console.error(e.message); process.exitCode = 1 })
