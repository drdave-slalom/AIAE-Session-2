const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');
const Database = require('better-sqlite3');

const VALID_PRIORITIES = ['Low', 'Medium', 'High'];

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Initialize in-memory SQLite database
const db = new Database(':memory:');

// Create todos table
db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT    NOT NULL,
    description TEXT,
    completed   INTEGER NOT NULL DEFAULT 0,
    priority    TEXT    NOT NULL DEFAULT 'Medium',
    due_date    TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log('In-memory database initialized');

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Backend server is running' });
});

// GET /api/todos — return all todos sorted by priority then due_date
app.get('/api/todos', (req, res) => {
  try {
    const todos = db.prepare(`
      SELECT * FROM todos
      ORDER BY
        completed ASC,
        CASE priority WHEN 'High' THEN 1 WHEN 'Medium' THEN 2 ELSE 3 END ASC,
        CASE WHEN due_date IS NULL OR due_date = '' THEN 1 ELSE 0 END ASC,
        due_date ASC,
        created_at DESC
    `).all();
    res.json(todos.map(normalizeTodo));
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

// POST /api/todos — create a new todo
app.post('/api/todos', (req, res) => {
  try {
    const { title, description = null, priority = 'Medium', due_date = null } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Todo title is required' });
    }

    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'Priority must be Low, Medium, or High' });
    }

    if (due_date !== null && due_date !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(due_date)) {
      return res.status(400).json({ error: 'due_date must be an ISO date string (YYYY-MM-DD) or null' });
    }

    const result = db.prepare(
      'INSERT INTO todos (title, description, priority, due_date) VALUES (?, ?, ?, ?)'
    ).run(title.trim(), description, priority, due_date || null);

    const todo = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(normalizeTodo(todo));
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// PUT /api/todos/:id — update a todo
app.put('/api/todos/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Valid todo ID is required' });
    }

    const existing = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    const {
      title     = existing.title,
      description = existing.description,
      completed = existing.completed,
      priority  = existing.priority,
      due_date  = existing.due_date,
    } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Todo title is required' });
    }

    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'Priority must be Low, Medium, or High' });
    }

    if (due_date !== null && due_date !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(due_date)) {
      return res.status(400).json({ error: 'due_date must be an ISO date string (YYYY-MM-DD) or null' });
    }

    db.prepare(
      'UPDATE todos SET title = ?, description = ?, completed = ?, priority = ?, due_date = ? WHERE id = ?'
    ).run(title.trim(), description, completed ? 1 : 0, priority, due_date || null, id);

    const updated = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    res.json(normalizeTodo(updated));
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// DELETE /api/todos/:id — delete a todo
app.delete('/api/todos/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Valid todo ID is required' });
    }

    const existing = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    db.prepare('DELETE FROM todos WHERE id = ?').run(id);
    res.json({ message: 'Todo deleted successfully', id });
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

// Normalize SQLite integers to JS booleans
function normalizeTodo(todo) {
  return { ...todo, completed: todo.completed === 1 };
}

module.exports = { app, db };