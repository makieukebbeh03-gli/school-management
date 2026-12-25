import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  admissionNo: { type: String, required: true, unique: true },
  grade: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Student', schema);