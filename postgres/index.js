// src/index.js
const express = require('express');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json());

app.get('/', async (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

// GET all users
app.get('/users', async (req, res) => {
  const result = await pool.query('SELECT * FROM users ORDER BY id');
  res.json(result.rows);
});

// POST new user
app.post('/users', async (req, res) => {
  const { name, age } = req.body;
  const result = await pool.query(
    'INSERT INTO users (name, age) VALUES ($1, $2) RETURNING *',
    [name, age]
  );
  res.json(result.rows[0] || { message: 'User created' });
});

// GET all products
app.get('/products', async (req, res) => {
  const result = await pool.query('SELECT * FROM products ORDER BY id');
  res.json(result.rows);
});

// POST new product
app.post('/products', async (req, res) => {
  const { name, price } = req.body;
  const result = await pool.query(
    'INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *',
    [name, price]
  );
  res.json(result.rows[0]);
});

// GET all orders with items
app.get('/orders', async (req, res) => {
  const result = await pool.query(`
    SELECT o.id AS order_id, u.name AS user_name, p.name AS product_name, oi.quantity
    FROM orders o
    JOIN users u ON o.user_id = u.id
    JOIN order_items oi ON oi.order_id = o.id
    JOIN products p ON oi.product_id = p.id
  `);
  res.json(result.rows);
});

// POST new order (user + product + quantity)
app.post('/orders', async (req, res) => {
  const { user_id, items } = req.body; // items = [{ product_id, quantity }]

  try {
    const order = await pool.query(
      'INSERT INTO orders (user_id) VALUES ($1) RETURNING *',
      [user_id]
    );
    const order_id = order.rows[0].id;

    for (let item of items) {
      await pool.query(
        'INSERT INTO order_items (order_id, product_id, quantity) VALUES ($1, $2, $3)',
        [order_id, item.product_id, item.quantity]
      );
    }

    res.json({ message: 'Order created', order_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});