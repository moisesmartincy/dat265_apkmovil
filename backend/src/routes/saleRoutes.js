const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const Product = require('../models/Product');
const Notification = require('../models/Notification');
const { sequelize } = require('../config/database');

// Get all sales
router.get('/', async (req, res) => {
    try {
        const sales = await Sale.findAll();
        res.json(sales);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create Sale
router.post('/', async (req, res) => {
    const { customerId, items, total } = req.body; // items: [{ productId, quantity }]

    const t = await sequelize.transaction();

    try {
        const sale = await Sale.create({ CustomerId: customerId, total }, { transaction: t });

        // Deduct stock for each item
        for (const item of items) {
            const product = await Product.findByPk(item.productId, { transaction: t });
            if (!product) throw new Error(`Product ${item.productId} not found`);

            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for ${product.name}`);
            }

            product.stock -= item.quantity;
            await product.save({ transaction: t });

            // Check Low Stock
            if (product.stock <= product.minStock) {
                // Create notification outside of transaction or within? Within is safer for consistency?
                // Actually better to do it after commit or within.
                await Notification.create({
                    title: 'Stock Bajo',
                    message: `El producto ${product.name} ha llegado a su mínimo (${product.stock}).`,
                    type: 'stock_low'
                }, { transaction: t });
            }
        }

        // Create Notification "Venta registrada"
        await Notification.create({
            title: 'Venta Registrada',
            message: `Venta #${sale.id} por $${total} registrada exitosamente.`,
            type: 'venta_registrada'
        }, { transaction: t });

        await t.commit();
        res.json(sale);

    } catch (err) {
        await t.rollback();
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
