const e = require("express");
const BookmarkModel = require("../models/bookmark_model");
const isValidUrl = require("../utils/validateUrl");


// Create a new Bookmark
// post /bookmark

const createBookmark = async (req,res) =>{
    try{
        const {url, title, description} = req.body;

        if (!isValidUrl(url)) {
           return res.status(400).json({
           error: "Invalid URL format"
          });
        }


        const newBookmark = await BookmarkModel.createBookmark(
            url,
            title,
            description || ""
        );
        res.status(201).json(newBookmark);
    }catch(error){
        console.error(error);
        res.status(500).json({
            error : "Internal server error"
        });
    }
};

// Get all bookmarks
// GET /bookmarks

const getAllBookmarks = async (req,res)=>{
    try {
        const bookmarks = await BookmarkModel.getAllBookmarks();
        res.status(200).json(bookmarks);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error : "Internal server error"
        });
    }
};


// Get bookmark by ID
// GET /bookmarjks/:id

const getBookmarkById = async (req,res)=>{
    try {
        const {id} = req.params;
        const bookmark = await BookmarkModel.getBookmarkById(id);

        if(!bookmark){
            return res.status(404).json({
                error : "Bookmark not found"
            });
        }
        res.status(200).json(bookmark);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error : " Internal server error"
        });
    }
};

//Update bookmark
 // PUT /bookmarks/:id

const updateBookmark = async (req, res) => {
  try {
    const { id } = req.params;
    const { url, title, description } = req.body;

    if (!url || !title || title.trim() === "") {
      return res.status(400).json({
        error: "URL and title are required"
      });
    }

    const changes = await BookmarkModel.updateBookmark(
      id,
      url,
      title,
      description || ""
    );

    if (changes === 0) {
      return res.status(404).json({
        error: "Bookmark not found"
      });
    }

    const updatedBookmark = await BookmarkModel.getBookmarkById(id);
    res.status(200).json(updatedBookmark);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};


 // Delete bookmark
 // DELETE /bookmarks/:id
 
const deleteBookmark = async (req, res) => {
  try {
    const { id } = req.params;

    const changes = await BookmarkModel.deleteBookmark(id);

    if (changes === 0) {
      return res.status(404).json({
        error: "Bookmark not found"
      });
    }

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports ={
    createBookmark,
    getAllBookmarks,
    getBookmarkById,
    updateBookmark,
    deleteBookmark
};