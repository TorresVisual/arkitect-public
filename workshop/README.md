# Community Workshop (moderated, no dedicated server)

The public catalog is `workshop/catalog.json` on the `main` branch of `TorresVisual/arkitect-public`. Arkitect reads that file using HTTPS without an account or token. The public release repository only needs the catalog and its review instructions; do not copy this private project or players' local files into it.

## Submitting a design

1. Save a color design in Skin Studio, a custom theme in Appearance, or a custom INI preset in the Builder.
2. Open **Home  Community Workshop  Share**, choose the saved design and enter a public creator alias and description.
3. Prepare the submission, review the exact JSON, copy it and open GitHub. Create an issue titled `Workshop: <design name>` and paste the JSON in a fenced code block. You may instead send the code to a moderator in the official Discord community.
4. Do not include passwords, private information, executable files, game files, or other people's work without permission. Valid skin-collection JSON is checked and published automatically. All other design types and oversized attachments require moderator approval.

## Moderating submissions

1. Check the submission's author and permission to share the design. Reject abuse, impersonation, unknown types, and links or unrelated private data. The catalog should contain only the design name, alias, short description and validated settings.
2. Review and test the design in the appropriate Arkitect editor, without automatically applying changes to the game. INI entries may contain only recognized builder option IDs and numeric values; do not publish raw INI text, `baseText`, `extras`, or arbitrary CVars. Skin entries may contain exactly one portable color design or palette, not image files or local paths.
3. Open `workshop/catalog.json` in the public repository. Append the approved JSON object to the `entries` array, preserving the top-level `version: 1`. Ensure the `id` is unique. Use a pull request or a reviewed commit; never overwrite another design unintentionally.
4. After the change is merged on `main`, refresh the Workshop. GitHub's raw-content cache may take a short time to update. To remove an entry, remove its object from the catalog in a reviewed commit. Removal does not delete designs users already imported.
5. Close the submission issue with the outcome.

The three `starter-*` entries are built-in examples provided by Arkitect, not submissions from other users. They also allow the Workshop to open offline. The last verified catalog is cached locally; favorites are local to each installation. The app does not collect votes, download executables or automatically change game settings.

## Version 1 format

```json
{
  "version": 1,
  "entries": [
    {
      "id": "example-unique-id",
      "kind": "theme",
      "title": "Example",
      "author": "Creator alias",
      "description": "A short description.",
      "data": {
        "name": "Example",
        "color": "#2dd4bf",
        "background": "#0c1420",
        "sidebar": "#111e2c",
        "foreground": "#e6f4f4"
      }
    }
  ]
}
```

`kind` is `theme`, `skin` (a one-item version 1 Studio library), or `ini` (only `ids` and `values`). Prefer the app's submission generator instead of writing data by hand. Catalogs are limited to 500 entries / 1 MiB, entries to 64 KiB. No service credentials are needed in the app.

## Complete skin collections (newer Arkitect versions)

Users can capture applied colors in **Custom Skin Studio → Skin Collections → Capture all applied skins**, review omissions, save, and choose **Share to Workshop**. The resulting single submission has `kind: "collection"` and `data` containing a portable loadout (`name`, `skins`, optional `outfit`). Valid collection JSON in an issue is automatically checked against the portable schema and published. Moderators can still review or remove any collection. No image files, private paths or game packages are allowed. Automatic and manual collection approvals are written to `workshop/collections.json`, not `catalog.json`; older clients continue to read the original catalog. Collection entries are limited to 256 KiB and 100 skins, and their catalog uses version 1. IDs must be unique across both catalogs. Importing only saves a local collection; applying it is a separate user action.

## Automatic collection publishing

The GitHub Actions workflow `Publish Workshop collections` runs when a `Workshop:` issue is opened, edited or reopened. Paste the generated collection JSON directly in the issue description (maximum 65,536 characters); valid portable collections are inserted once, acknowledged and the issue closed. Invalid submissions receive an explanation and can be edited. The workflow retains the issue number and submitting GitHub account for moderation, permits up to five automatically published collections per account per UTC day, and never executes issue content or opens links or attachments. Other designs and oversized text-file submissions are still reviewed manually. Automatic format validation does not replace human moderation; maintainers can remove inappropriate submissions. Creator aliases are self-selected.
