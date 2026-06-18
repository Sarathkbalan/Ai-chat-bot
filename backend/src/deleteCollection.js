const { client } = require("./services/vectorService");

async function deleteCollection() {
  try {
    await client.deleteCollection("documents");
    console.log("documents collection deleted");
  } catch (error) {
    console.error(error);
  }
}

deleteCollection();