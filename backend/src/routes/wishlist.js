const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlistController');
const { authenticateToken } = require('../middlewares/auth');

router.get('/', authenticateToken, wishlistController.getWishlist);
router.post('/', authenticateToken, wishlistController.addToWishlist);
router.delete('/:id', authenticateToken, wishlistController.removeFromWishlist);

module.exports = router;

