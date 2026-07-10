const express = require('express');
const { body, validationResult } = require('express-validator');
const { listProducts, getProduct, addProduct } = require('../controllers/productController');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
}

router.get('/', listProducts);
router.get('/:id', getProduct);

router.post(
  '/',
  requireAuth,
  requireAdmin,
  [
    body('name').trim().notEmpty(),
    body('price').isFloat({ min: 0 }),
    body('stockQuantity').isInt({ min: 0 }),
  ],
  validate,
  addProduct
);

module.exports = router;
