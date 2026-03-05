const express = require('express');
const cors = require('cors');
require('dotenv').config();

const usersRouter = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────
app.use(cors());                          // Allow requests from any origin
app.use(express.json());                  // Parse JSON request bodies

// ── Routes ─────────────────────────────────────────────
app.use('/public-api/users', usersRouter);

// ── Root endpoint (health check) ───────────────────────
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Users API is running!',
    version: '1.0.0',
    endpoints: {
      'GET    /api/users'        : 'Get all users',
      'GET    /api/users/:id'    : 'Get single user',
      'POST   /api/users'        : 'Create a user',
      'PUT    /api/users/:id'    : 'Full update a user',
      'PATCH  /api/users/:id'    : 'Partial update a user',
      'DELETE /api/users/:id'    : 'Delete a user'
    },
    user_fields: {
      name   : 'string (required)',
      email  : 'string, unique (required)',
      gender : '"male" or "female" (required)',
      status : '"active" or "inactive" (required)'
    }
  });
});

// ── 404 handler ────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ── Start server ───────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});