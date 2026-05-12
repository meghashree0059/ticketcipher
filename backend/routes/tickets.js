const express = require('express');
const router = express.Router();

let userTickets = [];

// GET /api/tickets/my
router.get('/my', (req, res) => {
  res.json({ success: true, tickets: userTickets });
});

// POST /api/tickets/purchase
router.post('/purchase', (req, res) => {
  const { eventId } = req.body || {};
  if (!eventId) return res.status(400).json({ success: false, message: 'eventId required' });
  const ticket = { id: `t_${Date.now()}`, eventId, status: 'purchased' };
  userTickets.push(ticket);
  res.json({ success: true, ticket });
});

module.exports = router;


