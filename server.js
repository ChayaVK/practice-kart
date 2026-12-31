const express = require('express');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(process.env.DB_FILE || path.join(__dirname, 'shop.db'));
db.exec(`
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, name TEXT, email TEXT UNIQUE, password TEXT);
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER);
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY, user_id INTEGER, product TEXT, quantity INTEGER,
    total INTEGER, status TEXT, cancel_reason TEXT);
  INSERT OR IGNORE INTO products (id, name, price) VALUES
    (1, 'Shirt', 500), (2, 'Shoes', 800), (3, 'Bag', 1000);
  INSERT OR IGNORE INTO users (id, name, email, password) VALUES
    (1, 'Asha', 'asha@example.com', 'Blue@123');
`);

const reasons = ['Changed my mind', 'Ordered by mistake', 'Found a better price'];

const app = express();
const sessions = new Map();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/users', (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
  if (db.prepare('SELECT id FROM users WHERE email = ?').get(email)) return res.status(409).json({ error: 'This email is already registered' });
  const r = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, password);
  res.status(201).json({ id: Number(r.lastInsertRowid), name, email });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body ?? {};
  const user = db.prepare('SELECT id, name FROM users WHERE email = ? AND password = ?').get(String(email), String(password));
  if (!user) return res.status(401).json({ error: 'Email or password is incorrect' });
  const token = randomUUID();
  sessions.set(token, user.id);
  res.json({ token, name: user.name });
});

function login(req, res, next) {
  req.userId = sessions.get((req.get('Authorization') || '').replace('Bearer ', ''));
  if (!req.userId) return res.status(401).json({ error: 'Please log in' });
  next();
}

app.get('/api/products', (req, res) => res.json(db.prepare('SELECT id, name, price FROM products').all()));

app.post('/api/orders', login, (req, res) => {
  const { product, quantity, coupon } = req.body ?? {};
  const item = db.prepare('SELECT price FROM products WHERE name = ?').get(String(product));
  if (!item) return res.status(400).json({ error: 'This product is not in the shop' });
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return res.status(400).json({ error: 'Quantity must be a whole number from 1 to 10' });
  let total = item.price * quantity;
  if (coupon) {
    if (coupon !== 'SAVE10' || total < 1000) return res.status(400).json({ error: 'Coupon cannot be applied' });
    total = total - total * 0.1;
  }
  const r = db.prepare("INSERT INTO orders (user_id, product, quantity, total, status) VALUES (?, ?, ?, ?, 'PLACED')").run(req.userId, product, quantity, total);
  res.status(201).json({ id: Number(r.lastInsertRowid), product, quantity, total, status: 'PLACED' });
});

app.get('/api/orders', login, (req, res) => res.json(db.prepare('SELECT id, product, quantity, total, status FROM orders WHERE user_id = ? ORDER BY id DESC').all(req.userId)));

app.post('/api/orders/:id/cancel', login, (req, res) => {
  const order = db.prepare('SELECT id, status FROM orders WHERE id = ? AND user_id = ?').get(Number(req.params.id), req.userId);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  if (order.status !== 'PLACED') return res.status(409).json({ error: 'This order cannot be cancelled' });
  const { reason } = req.body ?? {};
  if (!reasons.includes(reason)) return res.status(400).json({ error: 'Please select a reason' });
  db.prepare("UPDATE orders SET status = 'CANCELLED', cancel_reason = ? WHERE id = ?").run(reason, order.id);
  res.json({ id: order.id, status: 'CANCELLED' });
});

const port = process.env.PORT || 3100;
app.listen(port, () => console.log(`Practice Kart is ready: http://localhost:${port}`));
