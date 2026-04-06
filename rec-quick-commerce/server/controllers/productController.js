const Product = require('../models/Product');

const getProductsByShop = async (req, res, next) => {
  try {
    const { shopId } = req.params;
    const { category } = req.query;

    const filter = { shopId };
    if (category) filter.category = category;

    const products = await Product.find(filter).sort({ category: 1, name: 1 });
    res.json(products);
  } catch (e) {
    next(e);
  }
};

module.exports = { getProductsByShop };

