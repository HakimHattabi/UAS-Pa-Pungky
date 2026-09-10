const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const sequelize = require('./config/database');
const seedDatabase = require('./seeders/seedData');

// Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const saleRoutes = require('./routes/saleRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/sales', saleRoutes);

// Root - redirect to login
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

// Serve index.html after login
app.get('/app', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Test API
app.get('/api/test', (req, res) => {
    res.json({
        success: true,
        message: 'API Berjalan!',
        version: '2.0.0',
        database: 'SQLite'
    });
});

// Start Server
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('✅ Koneksi SQLite berhasil');

        await sequelize.sync({ alter: true });
        console.log('✅ Tabel ter-sync');

        await seedDatabase();

        app.listen(PORT, () => {
            console.log(`\n🚀 Server: http://localhost:${PORT}`);
            console.log(`🔐 Login: http://localhost:${PORT}`);
            console.log(`📱 Aplikasi: http://localhost:${PORT}/app`);
            console.log(`📁 Database: ${path.join(__dirname, '../database/kasir_gudang.sqlite')}`);
        });
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

startServer();