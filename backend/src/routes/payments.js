const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { authenticateToken } = require('../middlewares/auth');

router.post('/esewa', authenticateToken, paymentController.initiateEsewa);
// Verify endpoint doesn't require auth - Esewa redirects user here
router.post('/esewa/verify', paymentController.verifyEsewa);

module.exports = router;

