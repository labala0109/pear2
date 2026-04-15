import express from "express";
import cors from "cors";
import multer from "multer";

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// HOME
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// TEXT ENHANCE
app.post("/enhance", (req, res) => {
  const { text } = req.body;

  const improved =
    `Improved prompt: ${text}. High quality, detailed, 4k, realistic lighting`;

  res.json({ result: improved });
});

// IMAGE GENERATION
app.post("/generate", (req, res) => {
  res.json({
    image: "https://via.placeholder.com/512?text=Generated+Image"
  });
});

// IMAGE ANALYSIS
app.post("/analyze", upload.single("image"), (req, res) => {
  res.json({
    result: "Image uploaded successfully. It contains objects and scenery."
  });
});

// START SERVER
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});