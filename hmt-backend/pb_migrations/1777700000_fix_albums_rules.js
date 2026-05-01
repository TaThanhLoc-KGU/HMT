/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("albums");
  if (!collection) return;

  // Allow authenticated users to list/view all albums (admin)
  // Public users can only see published albums
  collection.listRule = `is_published = true || @request.auth.id != ""`;
  collection.viewRule = `is_published = true || @request.auth.id != ""`;

  app.save(collection);
}, (app) => {
  // Rollback: restore original rules
  const collection = app.findCollectionByNameOrId("albums");
  if (!collection) return;

  collection.listRule = "is_published = true";
  collection.viewRule = "is_published = true";

  app.save(collection);
});
