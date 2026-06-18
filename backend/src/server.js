const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Backend Connected"
  });
});
const authRoutes =
require("./routes/authRoutes");

app.use(
 "/api/auth",
 authRoutes
);  
const documentRoutes =
require("./routes/documentRoutes");

app.use(
 "/api/documents",
 documentRoutes
);
const chatRoutes =
require("./routes/chatRoutes");

app.use(
 "/api/chat",
 chatRoutes
);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});