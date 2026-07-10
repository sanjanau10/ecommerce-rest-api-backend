const express = require('express');
const { body, validationResult } = require('express-validator');
const { viewCart, addItem, deleteItem, checkout } = require('../controllers/cartController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
}

router.use(requireAuth);

router.get('/', viewCart);

router.post(
  '/items',
  [
    body('productId').isInt({ min: 1 }),
    body('quantity').optional().isInt({ min: 1 }),
  ],
  validate,
  addItem
);

router.delete('/items/:productId', deleteItem);
router.post('/checkout', checkout);

module.exports = router;
