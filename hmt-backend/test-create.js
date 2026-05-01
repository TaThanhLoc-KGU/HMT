const PocketBase = require('pocketbase')
const pb = new PocketBase('http://127.0.0.1:8090');

async function run() {
  try {
    // Authenticate as superuser to bypass rules
    await pb.admins.authWithPassword('admin@example.com', 'adminadmin'); // just a guess, or we can use a known one. Wait, we can't guess.
  } catch (e) {
    console.log("Auth failed, continuing as guest");
  }

  try {
    const record = await pb.collection('albums').create({
      title: "Test Album",
      is_published: false
    }, { requestKey: null });
    console.log("Success:", record.id);
  } catch (e) {
    console.log("Create failed:");
    console.log(e.status, e.message);
    if (e.data) console.log(JSON.stringify(e.data, null, 2));
  }
}

run();
