const express = require('express');
const router = express.Router();

// Mock user
const demoUser = {
  id: 'u_demo_1',
  firstName: 'Demo',
  lastName: 'User',
  email: 'demo@example.com',
};

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email } = req.body || {};
  return res.json({
    token: 'demo-token',
    user: { ...demoUser, email: email || demoUser.email },
  });
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { firstName, lastName, email } = req.body || {};
  return res.json({
    token: 'demo-token',
    user: {
      id: 'u_demo_2',
      firstName: firstName || 'New',
      lastName: lastName || 'User',
      email: email || 'new@example.com',
    },
  });
});

// GET /api/auth/me
router.get('/me', (req, res) => {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  return res.json({ user: demoUser });
});

module.exports = router;


