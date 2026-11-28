const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const users = store.collection('users');
const categories = store.collection('categories');
const products = store.collection('products');

const SEED_USERS = [
  { name: 'Alice', email: 'alice@example.com', password: 'hashed1', role: 'customer' },
  { name: 'Bob', email: 'bob@example.com', password: 'hashed2', role: 'admin' },
  { name: 'Charlie', email: 'charlie@example.com', password: 'hashed3', role: 'customer' }
];

const SEED_CATEGORIES = [
  { name: 'Electronics', description: 'Electronic devices and accessories' },
  { name: 'Clothing', description: 'Apparel and fashion items' },
  { name: 'Books', description: 'Books and publications' }
];

const SEED_PRODUCTS = [
  { name: 'Laptop', description: 'High-performance laptop', price: 999.99, category_id: 1, stock: 50 },
  { name: 'T-Shirt', description: 'Cotton t-shirt', price: 19.99, category_id: 2, stock: 200 },
  { name: 'JavaScript Guide', description: 'Complete JavaScript book', price: 39.99, category_id: 3, stock: 100 }
];

app.get('/api/health', async (req, res) => {
  try {
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const items = await users.list();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'name, email, password, role are required' });
    }
    const item = await users.create({ name, email, password, role });
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const item = await users.get(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ error: 'not found' });
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'name, email are required' });
    }
    const item = await users.update(Number(req.params.id), { name, email });
    if (!item) {
      return res.status(404).json({ error: 'not found' });
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const result = await users.remove(Number(req.params.id));
    if (!result) {
      return res.status(404).json({ error: 'not found' });
    }
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const items = await categories.list();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/categories', async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || !description) {
      return res.status(400).json({ error: 'name, description are required' });
    }
    const item = await categories.create({ name, description });
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/categories/:id', async (req, res) => {
  try {
    const item = await categories.get(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ error: 'not found' });
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.put('/api/categories/:id', async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || !description) {
      return res.status(400).json({ error: 'name, description are required' });
    }
    const item = await categories.update(Number(req.params.id), { name, description });
    if (!item) {
      return res.status(404).json({ error: 'not found' });
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/categories/:id', async (req, res) => {
  try {
    const result = await categories.remove(Number(req.params.id));
    if (!result) {
      return res.status(404).json({ error: 'not found' });
    }
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const items = await products.list();
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, description, price, category_id, stock } = req.body;
    if (!name || !description || price === undefined || !category_id || stock === undefined) {
      return res.status(400).json({ error: 'name, description, price, category_id, stock are required' });
    }
    const item = await products.create({ name, description, price, category_id, stock });
    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const item = await products.get(Number(req.params.id));
    if (!item) {
      return res.status(404).json({ error: 'not found' });
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { price, stock } = req.body;
    if (price === undefined || stock === undefined) {
      return res.status(400).json({ error: 'price, stock are required' });
    }
    const item = await products.update(Number(req.params.id), { price, stock });
    if (!item) {
      return res.status(404).json({ error: 'not found' });
    }
    res.json(item);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const result = await products.remove(Number(req.params.id));
    if (!result) {
      return res.status(404).json({ error: 'not found' });
    }
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'internal error' });
});

async function start() {
  await users.init(SEED_USERS);
  await categories.init(SEED_CATEGORIES);
  await products.init(SEED_PRODUCTS);

  app.listen(PORT, () => {
    console.log(`BeraStoreAPI running on port ${PORT}`);
  });
}

start();

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
