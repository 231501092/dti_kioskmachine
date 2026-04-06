const Shop = require('../models/Shop');

const getShops = async (req, res, next) => {
  try {
    const shops = await Shop.find().sort({ name: 1 });
    res.json(shops);
  } catch (e) {
    next(e);
  }
};

module.exports = { getShops };

