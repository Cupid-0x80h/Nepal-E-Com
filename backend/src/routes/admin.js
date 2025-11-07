const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken, authorizeAdmin } = require('../middlewares/auth');

// Products
router.get('/products', authenticateToken, authorizeAdmin, adminController.getAllProducts);
router.post('/products', authenticateToken, authorizeAdmin, adminController.createProduct);
router.put('/products/:id', authenticateToken, authorizeAdmin, adminController.updateProduct);
router.delete('/products/:id', authenticateToken, authorizeAdmin, adminController.deleteProduct);

// Orders
router.get('/orders', authenticateToken, authorizeAdmin, adminController.getAllOrders);
router.put('/orders/:id/status', authenticateToken, authorizeAdmin, adminController.updateOrderStatus);

// Users
router.get('/users', authenticateToken, authorizeAdmin, adminController.getAllUsers);
router.get('/analytics', authenticateToken, authorizeAdmin, adminController.getAnalytics);

module.exports = router;

