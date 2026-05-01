/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {

  // ── 1. club_info ────────────────────────────────────────────────
  const clubInfo = new Collection({
    name: "club_info",
    type: "base",
    fields: [
      { name: "key",   type: "text", required: true },
      { name: "value", type: "text" }
    ],
    indexes: [
      "CREATE UNIQUE INDEX idx_club_info_key ON club_info (key)"
    ],
    listRule:   "",
    viewRule:   "",
    createRule: `@request.auth.id != ""`,
    updateRule: `@request.auth.id != ""`,
    deleteRule: `@request.auth.id != ""`,
  });
  app.save(clubInfo);

  // ── 2. members ──────────────────────────────────────────────────
  const members = new Collection({
    name: "members",
    type: "base",
    fields: [
      { name: "name",          type: "text",   required: true },
      { name: "class_name",    type: "text" },
      { name: "school_year",   type: "text" },
      { name: "role",          type: "text",   required: true },
      { name: "specialty",     type: "text" },
      { name: "quote",         type: "text" },
      {
        name: "photo", type: "file",
        maxSelect: 1, maxSize: 5242880,
        mimeTypes: ["image/png", "image/jpeg", "image/webp"]
      },
      { name: "display_order", type: "number", required: true },
      { name: "is_active",     type: "bool",   required: true }
    ],
    listRule:   "is_active = true",
    viewRule:   "is_active = true",
    createRule: `@request.auth.id != ""`,
    updateRule: `@request.auth.id != ""`,
    deleteRule: `@request.auth.id != ""`,
  });
  app.save(members);

  // ── 3. stations ─────────────────────────────────────────────────
  const stations = new Collection({
    name: "stations",
    type: "base",
    fields: [
      { name: "name",          type: "text",   required: true },
      {
        name: "type", type: "select", required: true,
        maxSelect: 1,
        values: ["portrait", "landscape", "documentary", "event", "other"]
      },
      { name: "description",   type: "text" },
      { name: "cover",         type: "file", maxSelect: 1, maxSize: 10485760 },
      { name: "display_order", type: "number", required: true },
      { name: "is_active",     type: "bool",   required: true }
    ],
    listRule:   "is_active = true",
    viewRule:   "is_active = true",
    createRule: `@request.auth.id != ""`,
    updateRule: `@request.auth.id != ""`,
    deleteRule: `@request.auth.id != ""`,
  });
  app.save(stations);

  // ── 4. albums ───────────────────────────────────────────────────
  const stationsCol = app.findCollectionByNameOrId("stations");
  const membersCol  = app.findCollectionByNameOrId("members");

  const albums = new Collection({
    name: "albums",
    type: "base",
    fields: [
      { name: "title",       type: "text", required: true },
      { name: "description", type: "text" },
      {
        name: "station",
        type: "relation",
        collectionId: stationsCol.id,
        maxSelect: 1
      },
      {
        name: "photographer",
        type: "relation",
        collectionId: membersCol.id,
        maxSelect: 1
      },
      { name: "cover",        type: "file", maxSelect: 1, maxSize: 10485760 },
      { name: "event_date",   type: "text" },
      { name: "is_published", type: "bool", required: true }
    ],
    listRule:   `@request.auth.id != "" || is_published = true`,
    viewRule:   `@request.auth.id != "" || is_published = true`,
    createRule: `@request.auth.id != ""`,
    updateRule: `@request.auth.id != ""`,
    deleteRule: `@request.auth.id != ""`,
  });
  app.save(albums);

  // ── 5. photos ───────────────────────────────────────────────────
  const albumsCol = app.findCollectionByNameOrId("albums");

  const photos = new Collection({
    name: "photos",
    type: "base",
    fields: [
      {
        name: "album",
        type: "relation",
        collectionId: albumsCol.id,
        maxSelect: 1,
        required: true
      },
      {
        name: "image",
        type: "file",
        maxSelect: 1,
        maxSize: 20971520,
        required: true
      },
      { name: "caption",       type: "text" },
      { name: "display_order", type: "number", required: true }
    ],
    listRule:   "album.is_published = true",
    viewRule:   "album.is_published = true",
    createRule: `@request.auth.id != ""`,
    updateRule: `@request.auth.id != ""`,
    deleteRule: `@request.auth.id != ""`,
  });
  app.save(photos);

  // ── 6. hero_slides ──────────────────────────────────────────────
  const hero = new Collection({
    name: "hero_slides",
    type: "base",
    fields: [
      { name: "title",       type: "text", required: true },
      { name: "description", type: "text" },
      { name: "tag",         type: "text" },
      {
        name: "image",
        type: "file",
        maxSelect: 1,
        maxSize: 20971520,
        required: true
      },
      {
        name: "album",
        type: "relation",
        collectionId: albumsCol.id,
        maxSelect: 1
      },
      { name: "display_order", type: "number", required: true },
      { name: "is_active",     type: "bool",   required: true }
    ],
    listRule:   "is_active = true",
    viewRule:   "is_active = true",
    createRule: `@request.auth.id != ""`,
    updateRule: `@request.auth.id != ""`,
    deleteRule: `@request.auth.id != ""`,
  });
  app.save(hero);

  // ── 7. Seed club_info ────────────────────────────────────────────
  const seeds = [
    { key: "club_name",       value: "Humada Media Team" },
    { key: "school_name",     value: "THPT ___" },
    { key: "founded_year",    value: "2022" },
    { key: "vision_text",     value: "HMT là nơi những bạn trẻ đam mê nhiếp ảnh và truyền thông có thể học hỏi, sáng tạo và lưu giữ khoảnh khắc đẹp nhất của tuổi học trò." },
    { key: "group_photo_url", value: "" },
    { key: "stat_years",      value: "3+" },
    { key: "stat_members",    value: "24" },
    { key: "stat_photos",     value: "1200" },
  ];

  const ciCol = app.findCollectionByNameOrId("club_info");
  for (const seed of seeds) {
    const record = new Record(ciCol, seed);
    app.save(record);
  }

}, (app) => {
  // ── rollback: xoá theo thứ tự ngược ────────────────────────────
  for (const name of ["hero_slides", "photos", "albums", "stations", "members", "club_info"]) {
    try {
      app.delete(app.findCollectionByNameOrId(name));
    } catch (_) {}
  }
});
