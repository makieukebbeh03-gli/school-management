import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  subject: { type: String, required: true, trim: true },
  term: { type: String, required: true, trim: true },
  score: { type: Number, required: true, min: 0, max: 100 }
}, { timestamps: true });

schema.index({ student: 1, subject: 1, term: 1 }, { unique: true });

export default mongoose.model('Grade', schema);