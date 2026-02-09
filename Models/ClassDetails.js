import mongoose from "mongoose";

const ClassSchema = new mongoose.Schema({
    Students: Number,
    Seaction: String,
    isAc: Boolean
})

export default mongoose.model("Class" , ClassSchema);