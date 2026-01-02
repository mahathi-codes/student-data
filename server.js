const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// JSON data
let students = [
  { id: 1, name: "Anu", age: 20 },
  { id: 2, name: "Bala", age: 21 }
];

// READ
app.get("/students", (req, res) => {
  res.json(students);
});

// CREATE
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age
  };
  students.push(newStudent);
  res.json(newStudent);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});