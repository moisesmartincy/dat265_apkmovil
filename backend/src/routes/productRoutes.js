const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Notification = require('../models/Notification');

// Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create product
router.post('/', async (req, res) => {
    const { name, price, stock, minStock } = req.body;
    try {
        const product = await Product.create({ name, price, stock, minStock });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update product stock (Inventory)
router.put('/:id/stock', async (req, res) => {
    const { id } = req.params;
    const { stock } = req.body; // New absolute stock value or adjustment
    try {
        const product = await Product.findByPk(id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        product.stock = stock;
        await product.save();

        // Check for Low Stock
        if (product.stock <= product.minStock) {
            await Notification.create({
                title: 'Stock Bajo',
                message: `El producto ${product.name} tiene stock bajo (${product.stock}).`,
                type: 'stock_low',
            });
        }

        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
