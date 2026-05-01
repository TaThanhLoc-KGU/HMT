/// <reference path="../pb_data/types.d.ts" />

// PocketBase treats required:true on bool/number as "must be truthy",
// rejecting false and 0. Fix by setting required:false on is_active + display_order.
migrate((app) => {
  for (const colName of ['members', 'stations', 'hero_slides']) {
    const col = app.findCollectionByNameOrId(colName)

    const isActive = col.fields.getByName('is_active')
    if (isActive) isActive.required = false

    const dispOrder = col.fields.getByName('display_order')
    if (dispOrder) dispOrder.required = false

    app.save(col)
  }
}, (_app) => {
  // no rollback — required:false is always safer for bool/number
})
