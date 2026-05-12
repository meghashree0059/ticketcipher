const express = require('express');
const router = express.Router();

// GET /api/users/profile
router.get('/profile', (req, res) => {
  res.json({
    success: true,
    user: {
      id: 'u_demo_1',
      firstName: 'Demo',
      lastName: 'User',
      email: 'demo@example.com',
    },
  });
});

module.exports = router;


