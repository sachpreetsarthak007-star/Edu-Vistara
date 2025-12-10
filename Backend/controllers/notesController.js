const { readNotes, writeNotes } = require("../models/Notes");
const { v4: uuidv4 } = require("uuid");

// =====================================================
// GET notes by chapter
// =====================================================
exports.getNotesByChapter = (req, res) => {
  const chapterId = req.params.chapterId;

  const notes = readNotes().filter((n) => n.chapterId === chapterId);

  res.json(notes);
};

// =====================================================
// ADD a new note to a chapter
// =====================================================
exports.addNote = (req, res) => {
  const notes = readNotes();

  const newNote = {
    id: uuidv4(),
    chapterId: req.params.chapterId,
    title: req.body.title,
    type: req.body.type,
    fileUrl: req.body.fileUrl,
    description: req.body.description,
    tags: req.body.tags || []
  };

  notes.push(newNote);
  writeNotes(notes);

  res.json({
    message: "Note added successfully",
    note: newNote
  });
};

// =====================================================
// UPDATE an existing note
// =====================================================
exports.updateNote = (req, res) => {
  const chapterId = req.params.chapterId;
  const noteId = req.params.id;

  let notes = readNotes();

  // Find the note
  const index = notes.findIndex(
    (n) => n.id === noteId && n.chapterId === chapterId
  );

  if (index === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  // Update only provided fields
  const updatedNote = {
    ...notes[index],
    ...req.body
  };

  notes[index] = updatedNote;

  writeNotes(notes);

  res.json({
    message: "Note updated successfully",
    note: updatedNote
  });
};

// =====================================================
// DELETE a note
// =====================================================
exports.deleteNote = (req, res) => {
  const chapterId = req.params.chapterId;
  const noteId = req.params.id;

  let notes = readNotes();

  // Find the note
  const index = notes.findIndex(
    (n) => n.id === noteId && n.chapterId === chapterId
  );

  if (index === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  const deletedNote = notes[index];

  // Remove the note
  notes.splice(index, 1);
  writeNotes(notes);

  res.json({
    message: "Note deleted successfully",
    deletedNote
  });
};
