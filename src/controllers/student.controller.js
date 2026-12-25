import Student from '../models/student.model.js';

const pick = ({ fullName, admissionNo, grade } = {}) =>
  JSON.parse(JSON.stringify({ fullName, admissionNo, grade }));
const found = (res, s) => s ? res.json(s) : res.status(404).json({ message: 'Not found' });

export const list = async (req, res) => res.json(await Student.find());
export const create = async (req, res) =>
  res.status(201).json(await Student.create(pick(req.body)));
export const update = async (req, res) =>
  found(res, await Student.findByIdAndUpdate(req.params.id, pick(req.body),
    { returnDocument: 'after', runValidators: true }));
export const remove = async (req, res) =>
  found(res, await Student.findByIdAndDelete(req.params.id));