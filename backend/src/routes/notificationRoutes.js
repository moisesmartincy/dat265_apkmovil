const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// Get Notifications
router.get('/', async (req, res) => {
    try {
        const notifications = await Notification.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.json(notifications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Mark as read (optional)
router.put('/:id/read', async (req, res) => {
    // Implementation for marking as read
    res.json({ message: 'Marked as read' });
});

module.exports = router;
