const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');
const { authMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, saleController.getAllSales);
router.post('/', authMiddleware, saleController.createSale);
router.get('/:id', authMiddleware, saleController.getSaleById);

// Report Routes
router.get('/report/daily', authMiddleware, saleController.getDailyReport);
router.get('/report/monthly', authMiddleware, saleController.getMonthlyReport);
router.get('/report/yearly', authMiddleware, saleController.getYearlyReport);
router.get('/report/top-products', authMiddleware, saleController.getTopProducts);

module.exports = router;