const client = require("./services/vectorService");

async function test() {
  const collections = await client.getCollections();
  console.log("Qdrant Connected!");
  console.log(collections);
}

test().catch(console.error);