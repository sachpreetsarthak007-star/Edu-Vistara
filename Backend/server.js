const express = require("express");
const cors = require("cors");

const app = express();          // <-- THIS LINE WAS MISSING

app.use(cors());
app.use(express.json());

// Routes
const notesRoutes = require("./routes/notes");
app.use("/notes", notesRoutes);

// Server Start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
