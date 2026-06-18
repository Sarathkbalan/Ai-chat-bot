const client = require("./vectorService");
const { generateEmbedding } = require("./embeddingService");

const storeChunks = async (chunks) => {
  const points = [];

  for (let i = 0; i < chunks.length; i++) {
    const embedding =
      await generateEmbedding(chunks[i]);

    points.push({
      id: i + 1,
      vector: embedding,
      payload: {
        text: chunks[i],
      },
    });
  }

  await client.upsert("documents", {
    wait: true,
    points,
  });

  console.log("Stored", points.length, "chunks");
};

module.exports = {
  storeChunks,
};