const db = require("../db/database");

//create a new bookmark

const createBookmark = (url,title,description)=>{
    return new Promise((resolve,reject)=>{
        const  query =`
           INSERT INTO bookmarks (url,title,description,created_at) 
           VALUES ( ?, ?, ? ,?)
        `;

        const createdAt = new Date().toISOString();

        db.run(query,[url, title, description, createdAt], function (err){
            if(err){
                return reject(err);
            }

            resolve({
                id: this.lastID,
                url,
                title,
                description,
                craeted_at: createdAt
            });
        });
    });
};

// Get all bookmarks

const getAllBookmarks = () => {
    return new Promise((resolve,reject) => {
        db.all("SELECT * FROM bookmarks",[],(err,rows) =>{
            if(err){
                return reject(err);
            }
            resolve(rows);
        });
    });
};

// Get bookmark by ID

const getBookmarkById = (id) =>{
    return new Promise((resolve,reject) =>{
        db.get("SELECT * FROM bookmarks WHERE id = ?",[id],(err,rows) =>{
            if(err){
                return reject(err);
            }
            resolve(rows);
        });
    });
};

// Update bookmark

const updateBookmark = (id,url,title,description) =>{
    return new Promise((resolve,reject) =>{
        const query = `
          UPDATE bookmark
          SET url = ?, title = ?, description = ?
          WHERE id = ?
        `;

        db.run(query,[url, title, description,id], function(err){
            if(err){
                return reject(err);
            }
            resolve(this.changes);
        });
    });
};

// Delete bookmark

const deleteBookmark = (id) =>{
    return new Promise((resolve,reject)=>{
        db.run("DELETE FROM bookmarks WHERE id = ?",[id],function(err){
            if(err){
                return reject(err);
            }
            resolve(this.changes);
        });
    });
};

module.exports = {
    createBookmark,
    getAllBookmarks,
    getBookmarkById,
    updateBookmark,
    deleteBookmark
};