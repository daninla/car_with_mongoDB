exports.pagination = (req, res, next) => {
  const { page, limit } = req.query;
  req.pagination = { page: parseInt(page) || 0, limit: parseInt(limit) || 5 };
  next();
};
