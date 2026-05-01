/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const collection = new Collection({
    name: "footer",
    type: "base",
    fields: [
      { name: "address", type: "text" },
      { name: "email", type: "text" },
      { name: "phone", type: "text" },
      { name: "facebook", type: "text" },
    ],
    listRule: "",
    viewRule: "",
    createRule: "@request.auth.role = 'admin'",
    updateRule: "@request.auth.role = 'admin'",
    deleteRule: "@request.auth.role = 'admin'"
  })

  // Thêm autodate fields theo chuẩn PB v0.23+
  collection.fields.add(new AutodateField({
    name: "created",
    onCreate: true,
    onUpdate: false
  }))
  collection.fields.add(new AutodateField({
    name: "updated",
    onCreate: true,
    onUpdate: true
  }))

  app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("footer")
  if (collection) {
    app.delete(collection)
  }
})
