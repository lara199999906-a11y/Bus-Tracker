const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { initDatabase, getDb, saveDatabase } = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

let db = null;

// ==================== ROTAS ====================

// GET - Listar todas as rotas
app.get('/api/routes', (req, res) => {
  try {
    const result = db.exec('SELECT * FROM routes ORDER BY created_at DESC');
    const routes = result.length > 0 ? result[0].values.map(row => ({
      id: row[0],
      number: row[1],
      name: row[2],
      origin: row[3],
      destination: row[4],
      schedule: row[5],
      created_at: row[6]
    })) : [];
    res.json(routes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Criar nova rota
app.post('/api/routes', (req, res) => {
  const { number, name, origin, destination, schedule } = req.body;

  if (!number || !name || !origin || !destination || !schedule) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  try {
    db.run(
      'INSERT INTO routes (number, name, origin, destination, schedule) VALUES (?, ?, ?, ?, ?)',
      [number, name, origin, destination, schedule]
    );
    saveDatabase();

    // Obter ID da rota inserida
    const result = db.exec('SELECT last_insert_rowid() as id');
    const routeId = result[0].values[0][0];

    const newRoute = { id: routeId, number, name, origin, destination, schedule };

    // Notificar todos os usuários sobre a nova rota
    const usersResult = db.exec('SELECT id FROM users');
    if (usersResult.length > 0) {
      usersResult[0].values.forEach(userRow => {
        const userId = userRow[0];
        db.run(
          'INSERT INTO notifications (user_id, route_id, message) VALUES (?, ?, ?)',
          [userId, routeId, `Nova rota adicionada: ${name} (${number})`]
        );
      });
      saveDatabase();
    }

    res.status(201).json(newRoute);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== USUÁRIOS ====================

// GET - Listar usuários
app.get('/api/users', (req, res) => {
  try {
    const result = db.exec('SELECT * FROM users ORDER BY created_at DESC');
    const users = result.length > 0 ? result[0].values.map(row => ({
      id: row[0],
      name: row[1],
      email: row[2],
      phone: row[3],
      created_at: row[4]
    })) : [];
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Registrar novo usuário
app.post('/api/users', (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Nome e email são obrigatórios' });
  }

  try {
    db.run(
      'INSERT INTO users (name, email, phone) VALUES (?, ?, ?)',
      [name, email, phone || null]
    );
    saveDatabase();

    // Obter ID do usuário inserido
    const result = db.exec('SELECT last_insert_rowid() as id');
    const userId = result[0].values[0][0];

    res.status(201).json({ id: userId, name, email, phone });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== NOTIFICAÇÕES ====================

// GET - Notificações de um usuário
app.get('/api/users/:userId/notifications', (req, res) => {
  const { userId } = req.params;

  try {
    const result = db.exec(`
      SELECT n.id, n.user_id, n.route_id, n.message, n.read, n.created_at, r.number, r.name 
      FROM notifications n
      JOIN routes r ON n.route_id = r.id
      WHERE n.user_id = ? ORDER BY n.created_at DESC
    `, [userId]);

    const notifications = result.length > 0 ? result[0].values.map(row => ({
      id: row[0],
      user_id: row[1],
      route_id: row[2],
      message: row[3],
      read: row[4],
      created_at: row[5],
      number: row[6],
      name: row[7]
    })) : [];

    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT - Marcar notificação como lida
app.put('/api/notifications/:notificationId', (req, res) => {
  const { notificationId } = req.params;

  try {
    db.run('UPDATE notifications SET read = 1 WHERE id = ?', [notificationId]);
    saveDatabase();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== INSCRIÇÕES ====================

// POST - Inscrever usuário em uma rota
app.post('/api/subscriptions', (req, res) => {
  const { userId, routeId } = req.body;

  if (!userId || !routeId) {
    return res.status(400).json({ error: 'userId e routeId são obrigatórios' });
  }

  try {
    db.run(
      'INSERT INTO subscriptions (user_id, route_id) VALUES (?, ?)',
      [userId, routeId]
    );
    saveDatabase();
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Rotas inscritas de um usuário
app.get('/api/users/:userId/subscriptions', (req, res) => {
  const { userId } = req.params;

  try {
    const result = db.exec(`
      SELECT r.* FROM routes r
      JOIN subscriptions s ON r.id = s.route_id
      WHERE s.user_id = ? ORDER BY r.created_at DESC
    `, [userId]);

    const routes = result.length > 0 ? result[0].values.map(row => ({
      id: row[0],
      number: row[1],
      name: row[2],
      origin: row[3],
      destination: row[4],
      schedule: row[5],
      created_at: row[6]
    })) : [];

    res.json(routes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Desinscrever usuário de uma rota
app.delete('/api/subscriptions/:userId/:routeId', (req, res) => {
  const { userId, routeId } = req.params;

  try {
    db.run('DELETE FROM subscriptions WHERE user_id = ? AND route_id = ?', [userId, routeId]);
    saveDatabase();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inicializar banco de dados e iniciar servidor
initDatabase().then(database => {
  db = database;
  app.listen(PORT, () => {
    console.log(`🚌 Bus Tracker rodando em http://localhost:${PORT}`);
  });
}).catch(error => {
  console.error('Erro ao inicializar banco de dados:', error);
  process.exit(1);
});
