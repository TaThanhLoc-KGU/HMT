/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
  const collections = [
    'club_info',
    'members',
    'stations',
    'albums',
    'photos',
    'hero_slides',
    'site_files'
  ]

  for (const name of collections) {
    try {
      const col = app.findCollectionByNameOrId(name)

      // Add 'created'
      if (!col.fields.getByName('created')) {
        col.fields.add(new Field({
          system: false,
          id: "autodate_created_" + name,
          name: "created",
          type: "autodate",
          required: false,
          presentable: false,
          unique: false,
          options: {
            onCreate: true,
            onUpdate: false
          }
        }))
      }

      // Add 'updated'
      if (!col.fields.getByName('updated')) {
        col.fields.add(new Field({
          system: false,
          id: "autodate_updated_" + name,
          name: "updated",
          type: "autodate",
          required: false,
          presentable: false,
          unique: false,
          options: {
            onCreate: true,
            onUpdate: true
          }
        }))
      }

      app.save(col)
    } catch (e) {
      console.log("Error updating " + name, e)
    }
  }
}, (_app) => {
  // no rollback
})
