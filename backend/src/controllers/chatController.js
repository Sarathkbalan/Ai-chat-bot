const { GoogleGenerativeAI } = require("@google/generative-ai");

const { generateEmbedding } = require("../services/embeddingService");

const { searchChunks } = require("../services/vectorService");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    // Generate query embedding
    const queryEmbedding = await generateEmbedding(message);

    // Search Qdrant
    const results = await searchChunks(queryEmbedding);

    // Build context
    const context = results.map((item) => item.payload.text).join("\n\n");

    // RAG Prompt
    const prompt = `
You are a helpful AI assistant.

IMPORTANT FORMATTING RULES:

- Always answer in Markdown.
- Use ## headings for sections.
- Use tables for prices, comparisons, specifications, and structured data.
- Use bullet points for lists.
- Use numbered lists for steps.
- Use code blocks for code.
- Do NOT use excessive ** symbols.
- Keep responses clean and professional.
- Use proper spacing between sections.
- If information can be shown in a table, prefer a table.

Use ONLY the following context to answer.

Context:
${context}

Question:
${message}
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(prompt);

    const answer = result.response.text();

    res.json({
      answer,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
