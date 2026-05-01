/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const col = new Collection({
    name: "site_files",
    type: "base",
    fields: [
      { name: "key",  type: "text", required: true },
      {
        name: "file", type: "file",
        maxSelect: 1,
        maxSize: 10485760,
        mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/svg+xml", "image/gif"],
      },
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_site_files_key ON site_files (key)"
    ],
    listRule:   "",
    viewRule:   "",
    createRule: `@request.auth.id != ""`,
    updateRule: `@request.auth.id != ""`,
    deleteRule: `@request.auth.id != ""`,
  })
  app.save(col)
}, (app) => {
  const col = app.findCollectionByNameOrId("site_files")
  app.delete(col)
})
