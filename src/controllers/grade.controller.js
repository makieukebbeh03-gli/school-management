import Grade from '../models/grade.model.js';
import Student from '../models/student.model.js';

const clean = (o) => JSON.parse(JSON.stringify(o));
const found = (res, g) => g ? res.json(g) : res.status(404).json({ message: 'Not found' });

export const list = async (req, res) => {
  const { student } = req.query;
  const filter = typeof student === 'string' ? { student } : {};
  res.json(await Grade.find(filter).populate('student', 'fullName admissionNo'));
};

export const create = async (req, res) => {
  const { student, subject, term, score } = req.body ?? {};
  if (!student || !(await Student.exists({ _id: student }))) {
    return res.status(400).json({ message: 'Student not found' });
  }
  res.status(201).json(await Grade.create({ student, subject, term, score }));
};

export const update = async (req, res) => {
  const { subject, term, score } = req.body ?? {};
  found(res, await Grade.findByIdAndUpdate(req.params.id, clean({ subject, term, score }),
    { returnDocument: 'after', runValidators: true }));
};

export const remove = async (req, res) =>
  found(res, await Grade.findByIdAndDelete(req.params.id));