import express from "express";
import mongoose from "mongoose";
import Student from "./Models/Student.js";
import Class from "./Models/ClassDetails.js";


const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "Hello from backend" });
});
app.get("/test-db", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.post("/add-student", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: "Student saved" });
});

app.get("/class", async (req, res) => {
  const classes = await Class.find();
  res.json(classes);
});

app.post("/add-Class", async (req, res) => {
  const className = new Class(req.body);
  await className.save();
  res.json({ message: "clAss saved" });
});

app.get("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);

   if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

    res.json(student);
  } catch (error) {
     res.status(500).json({ error: error.message });
  }
});

app.patch("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(updatedStudent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

///// Delete the students by id

app.delete("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleteStudent = await Student.findByIdAndDelete(id);

    if (!deleteStudent) {
      return res.status(404).json({ message: "notPresnet" });
    }

    res.json({ message: "Student deleted", deleteStudent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

mongoose
  .connect("mongodb://127.0.0.1:27017/collage")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log("DB connection error:", err);
  });

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`started on the port ${PORT}`);
});
