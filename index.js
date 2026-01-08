const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const youtubeRoutes = require("./routes/youtube");
const matchRoutes = require("./routes/match");

const app = express();
const PORT = process.env.PORT || 4800;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/api/video", youtubeRoutes);
app.use("/api/match", matchRoutes);

// Home route (for testing/demo)
app.get("/", (req, res) => {
  res.send(
    "<h1>Mypay YouTube API is Running</h1><p>Use /api/video/:id or /api/match/card</p>"
  );
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
