const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// Get Customers
router.get('/', async (req, res) => {
    try {
        const customers = await Customer.findAll();
        res.json(customers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create Customer
router.post('/', async (req, res) => {
    try {
        const customer = await Customer.create(req.body);
        res.json(customer);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
