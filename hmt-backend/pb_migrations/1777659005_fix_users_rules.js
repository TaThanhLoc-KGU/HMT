/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const collection = app.findCollectionByNameOrId("users")

  collection.listRule = "id = @request.auth.id || @request.auth.role = 'admin'"
  collection.viewRule = "id = @request.auth.id || @request.auth.role = 'admin'"
  collection.createRule = "@request.auth.role = 'admin'"
  collection.updateRule = "id = @request.auth.id || @request.auth.role = 'admin'"
  collection.deleteRule = "id = @request.auth.id || @request.auth.role = 'admin'"

  app.save(collection)
}, (app) => {
  // rollback
  const collection = app.findCollectionByNameOrId("users")
  collection.listRule = "id = @request.auth.id"
  collection.viewRule = "id = @request.auth.id"
  collection.createRule = ""
  collection.updateRule = "id = @request.auth.id"
  collection.deleteRule = "id = @request.auth.id"
  app.save(collection)
})
