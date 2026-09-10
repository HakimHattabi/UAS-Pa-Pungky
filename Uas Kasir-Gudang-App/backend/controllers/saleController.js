const { Sale, Product, User } = require('../models');
const { v4: uuidv4 } = require('uuid');
const { Op } = require('sequelize');

const generateKode = () => {
    const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
    return 'INV-' + date + '-' + uuidv4().substring(0, 6).toUpperCase();
};

exports.getAllSales = async (req, res) => {
    try {
        const sales = await Sale.findAll({
            include: [
                { model: Product },
                { model: User, attributes: ['id', 'name', 'username'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json({ success: true, data: sales });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createSale = async (req, res) => {
    try {
        const { 
            product_id, jumlah, metode_pembayaran, 
            nama_pelanggan, diskon, user_id 
        } = req.body;

        const product = await Product.findByPk(product_id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        if (product.stok < jumlah) {
            return res.status(400).json({
                success: false,
                message: `Stok tidak mencukupi! Tersedia: ${product.stok}`
            });
        }

        const diskonPersen = diskon || 0;
        const subtotal = jumlah * product.harga_jual;
        const totalDiskon = (subtotal * diskonPersen) / 100;
        const total = subtotal - totalDiskon;
        const kode_penjualan = generateKode();

        const sale = await Sale.create({
            kode_penjualan,
            tanggal: new Date().toISOString().split('T')[0],
            product_id,
            jumlah,
            harga_jual: product.harga_jual,
            subtotal,
            diskon: diskonPersen,
            total,
            metode_pembayaran,
            nama_pelanggan: nama_pelanggan || 'Umum',
            user_id: user_id || 1
        });

        product.stok -= jumlah;
        await product.save();

        res.status(201).json({
            success: true,
            message: 'Penjualan berhasil',
            data: sale
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getSaleById = async (req, res) => {
    try {
        const { id } = req.params;
        const sale = await Sale.findByPk(id, {
            include: [
                { model: Product },
                { model: User, attributes: ['id', 'name', 'username'] }
            ]
        });

        if (!sale) {
            return res.status(404).json({
                success: false,
                message: 'Penjualan tidak ditemukan'
            });
        }

        res.json({ success: true, data: sale });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ===== LAPORAN HARIAN =====
exports.getDailyReport = async (req, res) => {
    try {
        const { tanggal } = req.query;
        const targetDate = tanggal || new Date().toISOString().split('T')[0];

        const sales = await Sale.findAll({
            where: { tanggal: targetDate },
            include: [
                { model: Product },
                { model: User, attributes: ['id', 'name'] }
            ],
            order: [['createdAt', 'DESC']]
        });

        const totalPenjualan = sales.reduce((sum, sale) => sum + parseFloat(sale.total), 0);
        const totalItem = sales.reduce((sum, sale) => sum + sale.jumlah, 0);
        const totalDiskon = sales.reduce((sum, sale) => sum + parseFloat(sale.diskon || 0), 0);

        const paymentMethods = {};
        sales.forEach(sale => {
            const method = sale.metode_pembayaran;
            paymentMethods[method] = (paymentMethods[method] || 0) + parseFloat(sale.total);
        });

        res.json({
            success: true,
            data: {
                tanggal: targetDate,
                total_penjualan: totalPenjualan,
                total_item: totalItem,
                total_diskon: totalDiskon,
                jumlah_transaksi: sales.length,
                payment_methods: paymentMethods,
                detail: sales
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ===== LAPORAN BULANAN =====
exports.getMonthlyReport = async (req, res) => {
    try {
        const { bulan, tahun } = req.query;
        const targetBulan = bulan || new Date().getMonth() + 1;
        const targetTahun = tahun || new Date().getFullYear();

        const startDate = `${targetTahun}-${String(targetBulan).padStart(2, '0')}-01`;
        const endDate = `${targetTahun}-${String(targetBulan).padStart(2, '0')}-${new Date(targetTahun, targetBulan, 0).getDate()}`;

        const sales = await Sale.findAll({
            where: {
                tanggal: { [Op.between]: [startDate, endDate] }
            },
            include: [
                { model: Product },
                { model: User, attributes: ['id', 'name'] }
            ],
            order: [['tanggal', 'ASC']]
        });

        const dailySummary = {};
        sales.forEach(sale => {
            const date = sale.tanggal;
            if (!dailySummary[date]) {
                dailySummary[date] = { total: 0, items: 0, transactions: 0 };
            }
            dailySummary[date].total += parseFloat(sale.total);
            dailySummary[date].items += sale.jumlah;
            dailySummary[date].transactions += 1;
        });

        const totalPenjualan = sales.reduce((sum, sale) => sum + parseFloat(sale.total), 0);
        const totalItem = sales.reduce((sum, sale) => sum + sale.jumlah, 0);

        const productSales = {};
        sales.forEach(sale => {
            const productName = sale.Product?.nama_produk || 'Unknown';
            if (!productSales[productName]) {
                productSales[productName] = { qty: 0, revenue: 0 };
            }
            productSales[productName].qty += sale.jumlah;
            productSales[productName].revenue += parseFloat(sale.total);
        });

        const topProducts = Object.entries(productSales)
            .map(([name, data]) => ({ name, ...data }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 10);

        res.json({
            success: true,
            data: {
                bulan: targetBulan,
                tahun: targetTahun,
                total_penjualan: totalPenjualan,
                total_item: totalItem,
                jumlah_transaksi: sales.length,
                daily_summary: dailySummary,
                top_products: topProducts,
                detail: sales
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ===== LAPORAN TAHUNAN =====
exports.getYearlyReport = async (req, res) => {
    try {
        const { tahun } = req.query;
        const targetTahun = tahun || new Date().getFullYear();

        const startDate = `${targetTahun}-01-01`;
        const endDate = `${targetTahun}-12-31`;

        const sales = await Sale.findAll({
            where: {
                tanggal: { [Op.between]: [startDate, endDate] }
            },
            include: [
                { model: Product },
                { model: User, attributes: ['id', 'name'] }
            ],
            order: [['tanggal', 'ASC']]
        });

        const monthlySummary = {};
        for (let i = 1; i <= 12; i++) {
            monthlySummary[i] = { total: 0, items: 0, transactions: 0 };
        }

        sales.forEach(sale => {
            const month = parseInt(sale.tanggal.split('-')[1]);
            monthlySummary[month].total += parseFloat(sale.total);
            monthlySummary[month].items += sale.jumlah;
            monthlySummary[month].transactions += 1;
        });

        const totalPenjualan = sales.reduce((sum, sale) => sum + parseFloat(sale.total), 0);
        const totalItem = sales.reduce((sum, sale) => sum + sale.jumlah, 0);

        const productSales = {};
        sales.forEach(sale => {
            const productName = sale.Product?.nama_produk || 'Unknown';
            if (!productSales[productName]) {
                productSales[productName] = { qty: 0, revenue: 0 };
            }
            productSales[productName].qty += sale.jumlah;
            productSales[productName].revenue += parseFloat(sale.total);
        });

        const topProducts = Object.entries(productSales)
            .map(([name, data]) => ({ name, ...data }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 10);

        const paymentMethods = {};
        sales.forEach(sale => {
            const method = sale.metode_pembayaran;
            paymentMethods[method] = (paymentMethods[method] || 0) + parseFloat(sale.total);
        });

        res.json({
            success: true,
            data: {
                tahun: targetTahun,
                total_penjualan: totalPenjualan,
                total_item: totalItem,
                jumlah_transaksi: sales.length,
                monthly_summary: monthlySummary,
                top_products: topProducts,
                payment_methods: paymentMethods,
                detail: sales
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ===== PRODUK TERLARIS =====
exports.getTopProducts = async (req, res) => {
    try {
        const { limit = 10, startDate, endDate } = req.query;

        const whereClause = {};
        if (startDate && endDate) {
            whereClause.tanggal = { [Op.between]: [startDate, endDate] };
        }

        const sales = await Sale.findAll({
            where: whereClause,
            include: [{ model: Product }]
        });

        const productSales = {};
        sales.forEach(sale => {
            const productName = sale.Product?.nama_produk || 'Unknown';
            if (!productSales[productName]) {
                productSales[productName] = { qty: 0, revenue: 0, product: sale.Product };
            }
            productSales[productName].qty += sale.jumlah;
            productSales[productName].revenue += parseFloat(sale.total);
        });

        const topProducts = Object.entries(productSales)
            .map(([name, data]) => ({ name, ...data }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, parseInt(limit));

        res.json({
            success: true,
            data: topProducts
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};