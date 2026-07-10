const db = require('../config/db');

async function getAllProducts({ category, search } = {}) {
  let query = 'SELECT * FROM products WHERE 1=1';
  const params = [];

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  if (search) {
    query += ' AND name LIKE ?';
    params.push(`%${search}%`);
  }

  query += ' ORDER BY created_at DESC';

  const [rows] = await db.execute(query, params);
  return rows;
}

async function getProductById(id) {
  const [rows] = await db.execute('SELECT * FROM products WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
}

async function createProduct({ name, description, price, stockQuantity, category, imageUrl }) {
  const [result] = await db.execute(
    `INSERT INTO products (name, description, price, stock_quantity, category, image_url)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, description, price, stockQuantity, category, imageUrl || null]
  );
  return getProductById(result.insertId);
}

async function updateStock(productId, quantityDelta) {
  const [result] = await db.execute(
    'UPDATE products SET stock_quantity = stock_quantity + ? WHERE id = ? AND stock_quantity + ? >= 0',
    [quantityDelta, productId, quantityDelta]
  );
  return result.affectedRows > 0;
}

module.exports = { getAllProducts, getProductById, createProduct, updateStock };
