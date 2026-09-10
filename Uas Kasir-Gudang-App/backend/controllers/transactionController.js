const { Transaction, Product, User } = require('../models');
const { v4: uuidv4 } = require('uuid');

const generateKode = () => {
    const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
    return 'TRX-' + date + '-' + uuidv4().substring(0, 6).toUpperCase();
};

exports.getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.findAll({
            include: [
                { model: Product },
                { model: User, attributes: ['id', 'name', 'username'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json({ success: true, data: transactions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createTransaction = async (req, res) => {
    try {
        const { product_id, tipe, jumlah, harga_satuan, keterangan, user_id } = req.body;

        const product = await Product.findByPk(product_id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        if (tipe === 'keluar' && product.stok < jumlah) {
            return res.status(400).json({
                success: false,
                message: `Stok tidak mencukupi! Tersedia: ${product.stok}`
            });
        }

        const total = jumlah * harga_satuan;
        const kode_transaksi = generateKode();

        const transaction = await Transaction.create({
            kode_transaksi,
            tanggal: new Date().toISOString().split('T')[0],
            product_id,
            tipe,
            jumlah,
            harga_satuan,
            total,
            keterangan: keterangan || '',
            user_id: user_id || 1
        });

        if (tipe === 'masuk') {
            product.stok += jumlah;
        } else {
            product.stok -= jumlah;
        }
        await product.save();

        res.status(201).json({
            success: true,
            message: 'Transaksi berhasil',
            data: transaction
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getTransactionById = async (req, res) => {
    try {
        const { id } = req.params;
        const transaction = await Transaction.findByPk(id, {
            include: [
                { model: Product },
                { model: User, attributes: ['id', 'name'] }
            ]
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaksi tidak ditemukan'
            });
        }

        res.json({ success: true, data: transaction });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};