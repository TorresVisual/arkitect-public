// Generated portable schema; contains no game files, assets, or user data.

const PATTERNS = [["solid","solid"],["stripe","stripe"],["camo","camo"],["digital","digital"],["gradient","gradient"],["carbon","carbon"],["marble","marble"],["lava","lava"],["spectrum","spectrum"],["chevron","chevron"],["hex","hex"],["grid","grid"],["waves","waves"],["topography","topography"],["tiger","tiger"],["splinter","splinter"],["speckle","speckle"],["circuit","circuit"],["brushed","brushed"],["scales","scales"],["rays","rays"],["plasma","plasma"],["field","field"],["pixelcamo","pixelcamo"],["facet","facet"],["fracture","fracture"],["panel","panel"],["racing","racing"],["woven","woven"],["forged","forged"],["contour","contour"],["riveted","riveted"],["ornate","ornate"],["damascus","damascus"],["scaleplate","scaleplate"],["finish-matte","finish-matte"],["finish-polished","finish-polished"],["finish-weathered","finish-weathered"],["gradient-horizontal","gradient-horizontal"],["gradient-vertical","gradient-vertical"],["finish-pearl","finish-pearl"],["finish-holo","finish-holo"],["finish-duotone","finish-duotone"],["cloth-winter-tide","cloth-winter-tide"],["cloth-midnight-sea","cloth-midnight-sea"],["sig-overdrive","sig-overdrive"],["sig-ember","sig-ember"],["sig-sakura","sig-sakura"],["sig-koi","sig-koi"],["sig-dragon","sig-dragon"],["sig-storm","sig-storm"],["sig-celestial","sig-celestial"],["sig-shatter","sig-shatter"],["sig-comic","sig-comic"],["sig-ink","sig-ink"],["sig-arcane","sig-arcane"],["sig-tech","sig-tech"]];
const ILLUSTRATED_COLLECTIONS = [{"id":"sig-wyrm"},{"id":"sig-neon-circuit"},{"id":"sig-crimson-ronin"},{"id":"sig-abyssal-reign"},{"id":"sig-void-plasma"},{"id":"sig-cryo-shard"},{"id":"sig-inferno-basalt"},{"id":"sig-venom-reactor"},{"id":"sig-solar-phoenix"},{"id":"sig-jade-dynasty"},{"id":"sig-event-horizon"},{"id":"sig-porcelain-bloom"},{"id":"sig-crimson-pulse"},{"id":"sig-auric-tempest"},{"id":"sig-arctic-specter"},{"id":"sig-abyssal-surge"}];
const illustratedVariants = (c             ) => [c.id, c.id+'-armor', c.id+'-mek'].map(pattern => ({pattern}));
const isClothingArtwork = (pattern       ) => ['cloth-winter-tide','cloth-winter-tide-pants','cloth-midnight-sea'].includes(pattern);
const tameCatalog = [{"id":"tame-achatina"},{"id":"tame-allosaurus"},{"id":"tame-amargasaurus"},{"id":"tame-ammonite"},{"id":"tame-andrewsarchus","nativeMaskOrder":true},{"id":"tame-anglerfish"},{"id":"tame-ankylosaurus","nativeMaskOrder":true},{"id":"tame-araneo"},{"id":"tame-archaeopteryx"},{"id":"tame-argentavis"},{"id":"tame-arthropluera","nativeMaskOrder":true},{"id":"tame-astrocetus"},{"id":"tame-astrodelphis"},{"id":"tame-baryonyx","nativeMaskOrder":true},{"id":"tame-basilisk","nativeMaskOrder":true},{"id":"tame-basilosaurus","nativeMaskOrder":true},{"id":"tame-beelzebufo"},{"id":"tame-bloodstalker","nativeMaskOrder":true},{"id":"tame-brontosaurus"},{"id":"tame-bulbdog"},{"id":"tame-carbonemys","nativeMaskOrder":true},{"id":"tame-carcharodontosaurus","nativeMaskOrder":true},{"id":"tame-carnotaurus"},{"id":"tame-castoroides"},{"id":"tame-chalicotherium"},{"id":"tame-cnidaria"},{"id":"tame-coelacanth"},{"id":"tame-compy"},{"id":"tame-crystal-wyvern","nativeMaskOrder":true},{"id":"tame-daeodon","nativeMaskOrder":true},{"id":"tame-deinonychus","nativeMaskOrder":true},{"id":"tame-desmo","nativeMaskOrder":true},{"id":"tame-dilophosaur"},{"id":"tame-dimetrodon"},{"id":"tame-dimorphodon"},{"id":"tame-dinopithecus","nativeMaskOrder":true},{"id":"tame-diplocaulus"},{"id":"tame-diplodocus","nativeMaskOrder":true},{"id":"tame-dire-bear"},{"id":"tame-direwolf"},{"id":"tame-dodo"},{"id":"tame-doedicurus"},{"id":"tame-dung-beetle"},{"id":"tame-dunkleosteus"},{"id":"tame-electrophorus"},{"id":"tame-enforcer"},{"id":"tame-equus","nativeMaskOrder":true},{"id":"tame-eurypterid"},{"id":"tame-featherlight"},{"id":"tame-fenrir"},{"id":"tame-ferox"},{"id":"tame-fjordhawk"},{"id":"tame-gacha"},{"id":"tame-gallimimus"},{"id":"tame-gasbags"},{"id":"tame-giant-bee"},{"id":"tame-giga","nativeMaskOrder":true},{"id":"tame-gigantopithecus"},{"id":"tame-glowtail"},{"id":"tame-griffin"},{"id":"tame-hesperornis"},{"id":"tame-hyaenodon"},{"id":"tame-ichthyornis"},{"id":"tame-ichthyosaurus"},{"id":"tame-iguanodon"},{"id":"tame-jerboa"},{"id":"tame-kairuku"},{"id":"tame-kaprosuchus"},{"id":"tame-karkinos","nativeMaskOrder":true},{"id":"tame-kentrosaurus"},{"id":"tame-lamprey"},{"id":"tame-leech"},{"id":"tame-leedsichthys"},{"id":"tame-liopleurodon"},{"id":"tame-lymantria","nativeMaskOrder":true},{"id":"tame-lystrosaurus"},{"id":"tame-maewing","nativeMaskOrder":true},{"id":"tame-magmasaur","nativeMaskOrder":true},{"id":"tame-mammoth","nativeMaskOrder":true},{"id":"tame-managarmr","nativeMaskOrder":true},{"id":"tame-manta"},{"id":"tame-mantis","nativeMaskOrder":true},{"id":"tame-megachelon","nativeMaskOrder":true},{"id":"tame-megalania"},{"id":"tame-megaloceros"},{"id":"tame-megalodon","nativeMaskOrder":true},{"id":"tame-megalosaurus"},{"id":"tame-meganeura"},{"id":"tame-megatherium"},{"id":"tame-mesopithecus"},{"id":"tame-microraptor"},{"id":"tame-morellatops"},{"id":"tame-mosasaurus","nativeMaskOrder":true},{"id":"tame-moschops"},{"id":"tame-noglin"},{"id":"tame-onyc"},{"id":"tame-otter"},{"id":"tame-oviraptor"},{"id":"tame-ovis","nativeMaskOrder":true},{"id":"tame-pachy"},{"id":"tame-pachyrhinosaurus"},{"id":"tame-paraceratherium","nativeMaskOrder":true},{"id":"tame-parasaur"},{"id":"tame-pegomastax"},{"id":"tame-pelagornis","nativeMaskOrder":true},{"id":"tame-phiomia"},{"id":"tame-phoenix"},{"id":"tame-plesiosaur","nativeMaskOrder":true},{"id":"tame-procoptodon"},{"id":"tame-pteranodon","nativeMaskOrder":true},{"id":"tame-pulmonoscorpius"},{"id":"tame-purlovia"},{"id":"tame-quetzal","nativeMaskOrder":true},{"id":"tame-raptor","nativeMaskOrder":true},{"id":"tame-ravager"},{"id":"tame-reaper"},{"id":"tame-rex","nativeMaskOrder":true},{"id":"tame-rhyniognatha"},{"id":"tame-rock-drake","nativeMaskOrder":true},{"id":"tame-rock-elemental"},{"id":"tame-roll-rat"},{"id":"tame-sabertooth"},{"id":"tame-sabertooth-salmon"},{"id":"tame-sarco"},{"id":"tame-scout"},{"id":"tame-seeker"},{"id":"tame-shadowmane","nativeMaskOrder":true},{"id":"tame-shinehorn"},{"id":"tame-sinomacrops","nativeMaskOrder":true},{"id":"tame-snow-owl","nativeMaskOrder":true},{"id":"tame-spinosaur","nativeMaskOrder":true},{"id":"tame-stegosaurus","nativeMaskOrder":true},{"id":"tame-tapejara","nativeMaskOrder":true},{"id":"tame-tek-parasaur"},{"id":"tame-tek-quetzal"},{"id":"tame-tek-raptor"},{"id":"tame-tek-rex"},{"id":"tame-tek-stego"},{"id":"tame-tek-trike"},{"id":"tame-terror-bird"},{"id":"tame-therizinosaur","nativeMaskOrder":true},{"id":"tame-thorny-dragon"},{"id":"tame-thylacoleo","nativeMaskOrder":true},{"id":"tame-titanoboa"},{"id":"tame-titanomyrma"},{"id":"tame-triceratops","nativeMaskOrder":true},{"id":"tame-trilobite"},{"id":"tame-troodon"},{"id":"tame-tropeognathus"},{"id":"tame-tusoteuthis","nativeMaskOrder":true},{"id":"tame-velonasaur","nativeMaskOrder":true},{"id":"tame-voidwyrm","nativeMaskOrder":false},{"id":"tame-vulture"},{"id":"tame-woolly-rhino","nativeMaskOrder":true},{"id":"tame-wyvern"},{"id":"tame-wyvern-lightning","nativeMaskOrder":true},{"id":"tame-wyvern-poison","nativeMaskOrder":true},{"id":"tame-yutyrannus","nativeMaskOrder":true}];
const tops = [["SnowSharkSweater","SnowSharkSweater"],["SharkPajamaShirt","SharkPajamaShirt"],["SioPajamaShirt","SioPajamaShirt"],["VigilPajamaShirt","VigilPajamaShirt"],["GingerbreadShirt","GingerbreadShirt"],["BasicBlueFlannel","BasicBlueFlannel"],["BlackoutTactical","BlackoutTactical"],["NoMercyTactical","NoMercyTactical"],["BasicTeeBlack","BasicTeeBlack"],["BasicTeeWhite","BasicTeeWhite"],["BasicHawaiianA","BasicHawaiianA"],["WinterScarfSweater","WinterScarfSweater"]];
const trousers = [["SharkPajamaPants","SharkPajamaPants"],["SioPajamaPants","SioPajamaPants"],["VigilPajamaPants","VigilPajamaPants"],["GingerbreadPants","GingerbreadPants"],["BlackoutCargo","BlackoutCargo"],["NoMercyCargo","NoMercyCargo"],["BasicCargoBlack","BasicCargoBlack"],["BasicDarkJeans","BasicDarkJeans"],["BasicKhakiPants","BasicKhakiPants"]];
const choices = {"helmet":[["original","original"],["iron-grin","iron-grin"],["no-mercy-mask","no-mercy-mask"],["grave-steel","grave-steel"],["ivory-warden","ivory-warden"],["winter","winter"],["safari","safari"],["sun","sun"],["witch","witch"],["party","party"],["valentine","valentine"]],"boots":[["original","original"],["blackout-combat","blackout-combat"],["no-mercy-combat","no-mercy-combat"],["combat","combat"],["work","work"],["pajama-1","pajama-1"],["pajama-2","pajama-2"]],"gloves":[["original","original"],["blackout-leather","blackout-leather"],["no-mercy-leather","no-mercy-leather"],["leather","leather"],["work","work"],["mittens","mittens"],["pajama-1","pajama-1"],["pajama-2","pajama-2"]]};
                                                                                                   
                                                                                                                                                             
                                                                                                        
                                                                   
                                                                                   
                                                                                                                                                                                                         
                                                                                                                                    
const emptyLibrary = ()                => ({ version: 1, palettes: [], outfits: [], sets: [], skins: [] })
const MAX_ENTRIES = 100
const MAX_FILE = 256 * 1024
const asObject = (value         )                          => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid studio file.')
  return value                           
}
const text = (value         )         => {
  if (typeof value !== 'string' || !value.trim() || value.length > 64) throw new Error('Names must contain 1-64 characters.')
  return value.trim()
}
const color = (value         )         => {
  if (typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) throw new Error('Invalid palette color.')
  return value.toLowerCase()
}
const colors = (value         )                => {
  const o = asObject(value)
  return { color: color(o.color), accent: color(o.accent), highlight: color(o.highlight), neonColor: color(o.neonColor) }
}
function paletteFromOptions(options            )                {
  return colors({ color: options.color, accent: options.accent ?? '#15181d', highlight: options.highlight ?? '#e8e4d8', neonColor: options.neonColor ?? '#c431ff' })
}
const item = (value         , list                                        )         => {
  if (typeof value !== 'string' || !list.some(([id]) => id === value)) throw new Error('Unknown clothing item.')
  return value
}
const patterns = new Set        ([...PATTERNS.map(([id]) => id), ...ILLUSTRATED_COLLECTIONS.flatMap(c => illustratedVariants(c).map(v => v.pattern)), 'cloth-winter-tide-pants'])
function designFrom(value         )                        {
  if (value === null) return null
  const o = asObject(value)
  if (typeof o.pattern !== 'string' || !patterns.has(o.pattern) || typeof o.tile !== 'number' || ![1, 2, 3, 4].includes(o.tile) || typeof o.neonIntensity !== 'number' || !Number.isFinite(o.neonIntensity) || o.neonIntensity < 0 || o.neonIntensity > 100 || typeof o.alignToModel !== 'boolean') throw new Error('Invalid outfit design.')
  if (o.patternRotation !== undefined && ![0,90,180,270].includes(o.patternRotation          ) || o.patternIntensity !== undefined && (typeof o.patternIntensity !== 'number' || !Number.isInteger(o.patternIntensity) || o.patternIntensity < 0 || o.patternIntensity > 100)) throw new Error('Invalid pattern settings.')
  return { ...colors(o), ...(o.patternRotation !== undefined ? { patternRotation: o.patternRotation           } : {}), ...(o.patternIntensity !== undefined ? { patternIntensity: o.patternIntensity           } : {}), pattern: o.pattern                         , tile: o.tile, neonIntensity: o.neonIntensity, alignToModel: o.alignToModel }
}
function lookFrom(value         )             {
  const o = asObject(value), outfit = asObject(o.outfit), clothing = asObject(outfit.clothing), accessories = asObject(outfit.accessories)
  if (accessories.gender !== 'male' && accessories.gender !== 'female') throw new Error('Invalid character layout.')
  return { name: text(o.name), outfit: { clothing: { top: item(clothing.top, tops), pants: item(clothing.pants, trousers) }, accessories: { helmet: item(accessories.helmet, choices.helmet), boots: item(accessories.boots, choices.boots), gloves: item(accessories.gloves, choices.gloves), gender: accessories.gender } }, design: designFrom(o.design) }
}
function makeLook(name        , outfit                        , design             )             {
  if (design?.mode === 'image') throw new Error('Image-based artwork is not portable. Choose a color design to save this outfit.')
  return lookFrom({ name, outfit, design: design ? { ...paletteFromOptions(design), pattern: design.pattern ?? 'solid', tile: design.tile, patternRotation: design.patternRotation, patternIntensity: design.patternIntensity, neonIntensity: design.neonIntensity ?? 0, alignToModel: Boolean(design.alignToModel) } : null })
}
function setFrom(value         )            {
  const o = asObject(value)
  const targets = o.targets
  if (!Array.isArray(targets) || targets.length < 2 || targets.length > 100 || targets.some(id => typeof id !== 'string' || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(id) || id.startsWith('clothing-')) || new Set(targets).size !== targets.length) throw new Error('Invalid matching set equipment.')
  const design = designFrom(o.design)
  if (!design || isClothingArtwork(design.pattern ?? 'solid')) throw new Error('Matching sets require a non-clothing color design.')
  return { name: text(o.name), targets: [...targets], design }
}
function makeSet(name        , options            )            {
  if (options.mode !== 'color' || options.targets.some(id => options.armorPieceColors?.[id] !== undefined || options.tameRegions?.[id] !== undefined)) throw new Error('Matching sets require a shared color design (no individual armor or tame colors or image artwork).')
  return setFrom({ name, targets: options.targets, design: { ...paletteFromOptions(options), pattern: options.pattern ?? 'solid', tile: options.tile, patternRotation: options.patternRotation, patternIntensity: options.patternIntensity, neonIntensity: options.neonIntensity ?? 0, alignToModel: Boolean(options.alignToModel) } })
}
function skinFrom(value         )             {
  const o = asObject(value)
  if (typeof o.target !== 'string' || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(o.target)) throw new Error('Invalid skin equipment.')
  const design = designFrom(o.design)
  if (!design || isClothingArtwork(design.pattern ?? 'solid') && !o.target.startsWith('clothing-')) throw new Error('Invalid skin design.')
  let pieces                      
  if (o.pieces !== undefined) {
    if (!o.target.startsWith('armor-')) throw new Error('Individual colors require armor.')
    const entries = Object.entries(asObject(o.pieces))
    if (!entries.length || entries.some(([id]) => !['helmet','chest','gloves','pants','boots'].includes(id))) throw new Error('Invalid armor pieces.')
    pieces = Object.fromEntries(entries.map(([id, value]) => [id, color(value)]))
  }
  let regions                       
  if (o.regions !== undefined) {
    const mek = o.target.startsWith('mek-')
    if (!mek && !o.target.startsWith('tame-')) throw new Error('Color regions require a tame or Mek.')
    const entries = Object.entries(asObject(o.regions))
    const max = mek ? 24 : 6
    if (entries.length > max || entries.some(([id]) => !/^(0|[1-9]\d*)$/.test(id) || Number(id) >= max)) throw new Error('Invalid color regions.')
    regions = Object.fromEntries(entries.map(([id, value]) => {
      const style = asObject(value)
      if (typeof style.pattern !== 'string' || !['solid','finish-matte','finish-polished','finish-weathered','brushed','woven','damascus','carbon','gradient-horizontal','gradient-vertical','finish-pearl','finish-holo','finish-duotone'].includes(style.pattern) || typeof style.tile !== 'number' || ![1,2,3,4].includes(style.tile) || typeof style.neonIntensity !== 'number' || !Number.isInteger(style.neonIntensity) || style.neonIntensity < 0 || style.neonIntensity > 100) throw new Error('Invalid region material.')
      return [id, { color: color(style.color), accent: color(style.accent), pattern: style.pattern                              , tile: style.tile, neonColor: color(style.neonColor), neonIntensity: style.neonIntensity }]
    }))
    // Older Daeodon presets stored the magenta zone under region 4 instead of 5.
    if (o.target === 'tame-daeodon' && regions['4']) {
      regions['5'] ??= regions['4']
      delete regions['4']
    } else if (o.regionMappingVersion !== 1 && tameCatalog.some(tame => tame.id === o.target && tame.nativeMaskOrder === true) && !['tame-equus', 'tame-daeodon'].includes(o.target)) {
      regions = Object.fromEntries(Object.entries(regions).map(([id, style]) => [id === '4' ? '5' : id === '5' ? '4' : id, style]))
    }
  }
  return { name: text(o.name), target: o.target, design, ...(pieces ? { pieces } : {}), ...(regions ? { regions, regionMappingVersion: 1 } : {}) }
}
function makeSkin(name        , options            )             {
  if (options.mode !== 'color' || options.targets.length !== 1) throw new Error('Choose one equipment group with a color design.')
  return skinFrom({ name, target: options.targets[0], pieces: options.armorPieceColors?.[options.targets[0]], regions: options.tameRegions?.[options.targets[0]], regionMappingVersion: 1, design: { ...paletteFromOptions(options), pattern: options.pattern ?? 'solid', tile: options.tile, patternRotation: options.patternRotation, patternIntensity: options.patternIntensity, neonIntensity: options.neonIntensity ?? 0, alignToModel: Boolean(options.alignToModel) } })
}
function entries                            (value         , parse                       )      {
  if (!Array.isArray(value) || value.length > MAX_ENTRIES) throw new Error('Invalid library size.')
  const result = value.map(parse)
  if (new Set(result.map(x => x.name.toLowerCase())).size !== result.length) throw new Error('Duplicate names in library.')
  return result
}
function parseLibrary(raw        )                {
  if (raw.length > MAX_FILE) throw new Error('Studio file is too large.')
  const o = asObject(JSON.parse(raw))
  if (o.version !== 1) throw new Error('Unsupported studio file version.')
  return { version: 1, palettes: entries(o.palettes, value => { const p = asObject(value); return { name: text(p.name), colors: colors(p.colors) } }), outfits: entries(o.outfits, lookFrom), sets: entries(o.sets === undefined ? [] : o.sets, setFrom), skins: entries(o.skins === undefined ? [] : o.skins, skinFrom) }
}

function validateLoadout(value         )          {
  if (!value || typeof value !== 'object') throw new Error('Invalid loadout.')
  const { name, skins, outfit } = value           
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 64 || !Array.isArray(skins) || skins.length > 100 || (!skins.length && !outfit)) throw new Error('Choose a name and at least one skin or outfit (maximum 100 skins).')
  // Reuse the portable skin schema to reject unknown patterns, paths and malformed region settings.
  const parsed = parseLibrary(JSON.stringify({ ...emptyLibrary(), skins, outfits: outfit ? [outfit] : [] }))
  if (new Set(parsed.skins.map(s => s.target)).size !== parsed.skins.length) throw new Error('Choose only one skin per equipment group.')
  if (parsed.skins.some(s => s.target === 'armor-cloth' && (!s.pieces || s.pieces.pants)) && parsed.skins.some(s => ['clothing-pants-male','clothing-pants-female'].includes(s.target))) throw new Error('Cloth Armor and standard trousers share textures.')
  if (outfit && parsed.skins.some(s => s.target === 'armor-flak' || s.target.startsWith('clothing-'))) throw new Error('Complete outfits cannot be combined with Flak or clothing skins because they share game files.')
  return { name: name.trim(), skins: parsed.skins, ...(parsed.outfits[0] ? { outfit: parsed.outfits[0] } : {}) }
}


module.exports = { validateLoadout };
