/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const albums = app.findCollectionByNameOrId('albums')
  const isPublished = albums.fields.getByName('is_published')
  if (isPublished) isPublished.required = false
  app.save(albums)

  const photos = app.findCollectionByNameOrId('photos')
  const displayOrder = photos.fields.getByName('display_order')
  if (displayOrder) displayOrder.required = false
  app.save(photos)
}, (_app) => {
  // no rollback
})
