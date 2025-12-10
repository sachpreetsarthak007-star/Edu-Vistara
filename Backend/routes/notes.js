const express = require("express");
const router = express.Router();

const {
  getNotesByChapter,
  addNote,
  updateNote,
  deleteNote
} = require("../controllers/notesController");

// =====================================================
// GET all notes of a chapter
// =====================================================
router.get("/:chapterId", getNotesByChapter);

// =====================================================
// ADD a new note to a chapter
// =====================================================
router.post("/:chapterId", addNote);

// =====================================================
// UPDATE a note by ID
// =====================================================
router.put("/:chapterId/:id", updateNote);

// =====================================================
// DELETE a note by ID
// =====================================================
router.delete("/:chapterId/:id", deleteNote);

module.exports = router;
