const express = require("express");
const router = express.Router();

const bookmarkController = require("../controllers/bookmark.controllers");

// POST /bookmarks → Create bookmark
router.post("/bookmarks", bookmarkController.createBookmark);

// GET /bookmarks → Get all bookmarks
router.get("/bookmarks", bookmarkController.getAllBookmarks);

// GET /bookmarks/:id → Get bookmark by ID
router.get("/bookmarks/:id", bookmarkController.getBookmarkById);

// PUT /bookmarks/:id → Update bookmark
router.put("/bookmarks/:id", bookmarkController.updateBookmark);

// DELETE /bookmarks/:id → Delete bookmark
router.delete("/bookmarks/:id", bookmarkController.deleteBookmark);

module.exports = router;
