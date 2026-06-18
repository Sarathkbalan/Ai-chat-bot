const fs = require("fs");

const Document = require("../models/Document");
const { extractText } = require("../services/pdfServices");
const { splitText } = require("../services/chunkService");
const { storeChunks } = require("../services/vectorService");

exports.uploadDocument = async (req, res) => {
  try {
    const document = await Document.create({
      userId: req.user.id,
      fileName: req.file.filename,
      filePath: req.file.path,
      fileType: req.file.mimetype,
    });

    const text = await extractText(req.file.path);

    console.log("=================================");
    console.log("PDF TEXT EXTRACTED");
    console.log("=================================");

    const chunks = await splitText(text);

    console.log("=================================");
    console.log("TOTAL CHUNKS:", chunks.length);
    console.log("=================================");

    const storedCount =
      await storeChunks(chunks);

    console.log(
      `Stored ${storedCount} chunks in Qdrant`
    );

    res.status(201).json({
      success: true,
      message: "PDF Uploaded Successfully",
      document,
      totalChunks: chunks.length,
      storedChunks: storedCount,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      userId: req.user.id,
    });

    res.json(documents);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteDocument = async (req, res) => {
  try {

    const document =
      await Document.findById(
        req.params.id
      );

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    if (
      document.filePath &&
      fs.existsSync(document.filePath)
    ) {
      fs.unlinkSync(
        document.filePath
      );
    }

    await Document.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Document deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};