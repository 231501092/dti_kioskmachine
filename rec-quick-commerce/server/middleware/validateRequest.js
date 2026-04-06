module.exports = (requiredFields = []) => (req, res, next) => {
  const missing = requiredFields.filter((f) => req.body?.[f] === undefined || req.body?.[f] === null || req.body?.[f] === '');
  if (missing.length) {
    res.status(400);
    return next(new Error(`Missing required fields: ${missing.join(', ')}`));
  }
  return next();
};

