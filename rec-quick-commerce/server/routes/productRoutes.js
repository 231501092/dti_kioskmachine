const express = require('express');
const { getProductsByShop } = require('../controllers/productController');

const router = express.Router();

router.get('/:shopId', getProductsByShop);

module.exports = router;

