const { QdrantClient } = require("@qdrant/js-client-rest");
const { generateEmbedding } = require("./embeddingService");

const client = new QdrantClient({
  url: "http://localhost:6333",
});

const storeChunks = async (chunks) => {
  const points = [];

  for (let i = 0; i < chunks.length; i++) {
    const embedding =
      await generateEmbedding(chunks[i]);

    points.push({
      id: Date.now() + i,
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

  return points.length;
};
const searchChunks = async (queryEmbedding) => {
  const results = await client.search(
    "documents",
    {
      vector: queryEmbedding,
      limit: 5,
    }
  );

  return results;
};

module.exports = {
  client,
  storeChunks,
  searchChunks,
};

