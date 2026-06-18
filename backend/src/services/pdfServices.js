const fs = require("fs");
const pdf = require("pdf-parse");

console.log(pdf);

const extractText = async (filePath) => {
  const buffer = fs.readFileSync(filePath);

  const data = await pdf(buffer);

  return data.text;
};

module.exports = {
  extractText,
};