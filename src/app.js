const express = require("express");
require("./db/database");

const bookmarkRoutes = require("./routes/bookmark_routes")
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Bookmark API is running"
  });
});

app.use(bookmarkRoutes);

module.exports = app;
