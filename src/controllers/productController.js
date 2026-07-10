const {
  getAllProducts,
  getProductById,
  createProduct,
} = require('../models/productModel');

async function listProducts(req, res, next) {
  try {
    const { category, search } = req.query;
    const products = await getAllProducts({ category, search });
    res.json({ products });
  } catch (err) {
    next(err);
  }
}

async function getProduct(req, res, next) {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ product });
  } catch (err) {
    next(err);
  }
}

async function addProduct(req, res, next) {
  try {
    const { name, description, price, stockQuantity, category, imageUrl } = req.body;
    const product = await createProduct({ name, description, price, stockQuantity, category, imageUrl });
    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
}

module.exports = { listProducts, getProduct, addProduct };
