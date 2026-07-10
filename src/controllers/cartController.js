const db = require('../config/db');
const {
  getOrCreateCart,
  getCartItems,
  addOrUpdateItem,
  removeItem,
  clearCart,
} = require('../models/cartModel');

async function viewCart(req, res, next) {
  try {
    const cart = await getOrCreateCart(req.user.id);
    const items = await getCartItems(cart.id);
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    res.json({ cartId: cart.id, items, total: Number(total.toFixed(2)) });
  } catch (err) {
    next(err);
  }
}

async function addItem(req, res, next) {
  try {
    const { productId, quantity } = req.body;
    const cart = await getOrCreateCart(req.user.id);
    await addOrUpdateItem(cart.id, productId, quantity || 1);
    const items = await getCartItems(cart.id);
    res.status(201).json({ items });
  } catch (err) {
    next(err);
  }
}

async function deleteItem(req, res, next) {
  try {
    const cart = await getOrCreateCart(req.user.id);
    const removed = await removeItem(cart.id, req.params.productId);
    if (!removed) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

// Checkout runs inside a DB transaction: stock is verified and
// decremented, an order + order_items are written, and the cart is
// cleared — all-or-nothing to avoid overselling or partial orders.
async function checkout(req, res, next) {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const cart = await getOrCreateCart(req.user.id);
    const items = await getCartItems(cart.id);

    if (items.length === 0) {
      await connection.rollback();
      return res.status(400).json({ error: 'Cart is empty' });
    }

    for (const item of items) {
      if (item.stock_quantity < item.quantity) {
        await connection.rollback();
        return res.status(409).json({ error: `Insufficient stock for "${item.name}"` });
      }
    }

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const [orderResult] = await connection.execute(
      'INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)',
      [req.user.id, total.toFixed(2), 'paid']
    );
    const orderId = orderResult.insertId;

    for (const item of items) {
      await connection.execute(
        `INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase)
         VALUES (?, ?, ?, ?)`,
        [orderId, item.product_id, item.quantity, item.price]
      );
      await connection.execute(
        'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    await connection.execute('DELETE FROM cart_items WHERE cart_id = ?', [cart.id]);

    await connection.commit();
    res.status(201).json({ orderId, total: Number(total.toFixed(2)), status: 'paid' });
  } catch (err) {
    await connection.rollback();
    next(err);
  } finally {
    connection.release();
  }
}

module.exports = { viewCart, addItem, deleteItem, checkout };
