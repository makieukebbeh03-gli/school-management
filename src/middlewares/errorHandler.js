export default (err, req, res, next) => {
  if (['CastError', 'ValidationError'].includes(err.name)) {
    return res.status(400).json({ message: 'Invalid data' });
  }
  if (err.code === 11000) return res.status(409).json({ message: 'Already exists' });
  console.error(err);
  res.status(500).json({ message: 'Server error' });
};