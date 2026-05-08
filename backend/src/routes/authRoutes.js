const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Login Route
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // In a real app, use bcrypt to compare hashed passwords
        const user = await User.findOne({ where: { username } });

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        if (user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Return user info (token generation omitted for simplicity)
        res.json({ id: user.id, username: user.username, role: user.role });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Register Route (for setup)
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const newUser = await User.create({ username, password });
        res.json(newUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
