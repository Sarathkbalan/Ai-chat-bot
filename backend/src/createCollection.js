const { client } =
 require("./services/vectorService");

async function createCollection() {

  try {

    await client.createCollection(
      "documents",
      {
        vectors: {
          size: 384,
          distance: "Cosine",
        },
      }
    );

    console.log("Created");

  } catch (err) {
    console.log(err.message);
  }
}

createCollection();