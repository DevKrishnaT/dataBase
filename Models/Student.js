import  mongoose from "mongoose";

const StudentsSchema = new mongoose.Schema({
    name: String,
    age:Number,
    isPassed: Boolean,
    cgpa: Number
})
const Student = mongoose.model("Students", StudentsSchema);

export default Student;
