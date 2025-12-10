const fs = require("fs");
const path = require("path");

const notesFilePath = path.join(__dirname, "../data/notes.json");

function readNotes() {
  const data = fs.readFileSync(notesFilePath, "utf-8");
  return JSON.parse(data);
}

function writeNotes(data) {
  fs.writeFileSync(notesFilePath, JSON.stringify(data, null, 2));
}

module.exports = { readNotes, writeNotes };
