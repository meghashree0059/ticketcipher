const express = require('express');
const router = express.Router();

const events = [
  { id: 1, title: 'Manchester United vs Liverpool', category: 'Sports', date: '2024-02-15', time: '20:00', location: 'Old Trafford, Manchester', price: 89.99 },
  { id: 2, title: 'Taylor Swift - The Eras Tour', category: 'Concert', date: '2024-03-20', time: '19:30', location: 'Wembley Stadium, London', price: 199.99 },
];

// GET /api/events
router.get('/', (req, res) => {
  res.json({ success: true, events });
});

// GET /api/events/:id
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const ev = events.find(e => e.id === id);
  if (!ev) return res.status(404).json({ success: false, message: 'Event not found' });
  res.json({ success: true, event: ev });
});

module.exports = router;


