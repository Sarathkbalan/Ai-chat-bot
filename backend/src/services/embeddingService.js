
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const genAI = new GoogleGenerativeAI(
//   process.env.GEMINI_API_KEY
// );

// const generateEmbedding = async (text) => {
//   try {
//     // Temporary embedding for testing

//     const embedding = Array.from(
//       { length: 768 },
//       () => Math.random()
//     );

//     return embedding;

//   } catch (error) {
//     console.error(error);
//     throw error;
//   }
// };

// module.exports = {
//   generateEmbedding,
// };
const { pipeline } =
  require("@xenova/transformers");

let extractor;

async function loadModel() {
  if (!extractor) {
    extractor = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );
  }
  return extractor;
}

const generateEmbedding = async (text) => {
  const model = await loadModel();

  const output = await model(text, {
    pooling: "mean",
    normalize: true,
  });

  return Array.from(output.data);
};

module.exports = {
  generateEmbedding,
};