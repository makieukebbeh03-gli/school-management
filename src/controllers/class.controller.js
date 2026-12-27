import Class from '../models/class.model.js';

const pick = ({ name, teacher } = {}) =>
    JSON.parse(JSON.stringify({ name, teacher}));
const found = (res, c) => c ? res.json(c) : res.status(404).json({message: 'Not found' });

export const list = async (req, res) =>
    res.json(await Class.find().populate( 'teacher', 'name'));
export const create = async (req, res) =>
    res.status(201).json(await Class.create(pick(req.body)));
export const update = async (req, res) =>
    found(res, await Class.findByIdAndUpdate(req.params.id, pick(req.body),
{ returnDocument: 'after', runValidators: true}));
export const remove = async (req, res) =>
    found(res, await Class.findByIdAndDelete(req.params.id));