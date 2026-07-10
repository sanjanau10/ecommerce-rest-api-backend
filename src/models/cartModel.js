const db = require('../config/db');

async function getOrCreateCart(userId) {
  const [rows] = await db.execute('SELECT * FROM carts WHERE user_id = ? LIMIT 1', [userId]);
  if (rows[0]) return rows[0];

  const [result] = await db.execute('INSERT INTO carts (user_id) VALUES (?)', [userId]);
  return { id: result.insertId, user_id: userId };
}

async function getCartItems(cartId) {
  const [rows] = await db.execute(
    `SELECT ci.id, ci.quantity, p.id AS product_id, p.name, p.price, p.stock_quantity
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = ?`,
    [cartId]
  );
  return rows;
}

async function addOrUpdateItem(cartId, productId, quantity) {
  await db.execute(
    `INSERT INTO cart_items (cart_id, product_id, quantity)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
    [cartId, productId, quantity]
  );
}

async function removeItem(cartId, productId) {
  const [result] = await db.execute(
    'DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?',
    [cartId, productId]
  );
  return result.affectedRows > 0;
}

async function clearCart(cartId) {
  await db.execute('DELETE FROM cart_items WHERE cart_id = ?', [cartId]);
}

module.exports = { getOrCreateCart, getCartItems, addOrUpdateItem, removeItem, clearCart };
