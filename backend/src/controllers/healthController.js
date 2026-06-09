exports.getHealth = (req, res) => {
  res.status(200).json({ status: 'success', message: 'Rental Management API is healthy' });
};
