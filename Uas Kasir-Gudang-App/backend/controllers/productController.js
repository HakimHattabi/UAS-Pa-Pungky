const { Product, Category } = require('../models');
const { v4: uuidv4 } = require('uuid');

const generateKode = () => {
    return 'PRD-' + uuidv4().substring(0, 8).toUpperCase();
};

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            include: [{ model: Category }],
            order: [['createdAt', 'DESC']]
        });
        res.json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const { 
            nama_produk, deskripsi, stok, stok_minimum, 
            harga_beli, harga_jual, satuan, kategori, category_id 
        } = req.body;

        const product = await Product.create({
            kode_produk: generateKode(),
            nama_produk,
            deskripsi: deskripsi || '',
            stok: stok || 0,
            stok_minimum: stok_minimum || 5,
            harga_beli,
            harga_jual,
            satuan: satuan || 'pcs',
            kategori,
            category_id: category_id || null
        });

        res.status(201).json({
            success: true,
            message: 'Produk berhasil ditambahkan',
            data: product
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id, {
            include: [{ model: Category }]
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        res.json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        await product.update(req.body);

        res.json({
            success: true,
            message: 'Produk berhasil diupdate',
            data: product
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        await product.destroy();

        res.json({
            success: true,
            message: 'Produk berhasil dihapus'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json({ success: true, data: categories });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        const { stok, tipe, keterangan } = req.body;

        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Produk tidak ditemukan'
            });
        }

        const perubahan = parseInt(stok);
        if (tipe === 'keluar' && product.stok < perubahan) {
            return res.status(400).json({
                success: false,
                message: `Stok tidak mencukupi! Tersedia: ${product.stok}`
            });
        }

        const stokLama = product.stok;
        if (tipe === 'masuk') {
            product.stok += perubahan;
        } else {
            product.stok -= perubahan;
        }
        await product.save();

        // Buat transaksi gudang
        const { Transaction } = require('../models');
        await Transaction.create({
            kode_transaksi: 'TRX-' + new Date().toISOString().split('T')[0].replace(/-/g, '') + '-' + Math.random().toString(36).substring(2, 8).toUpperCase(),
            tanggal: new Date().toISOString().split('T')[0],
            tipe: tipe,
            product_id: product.id,
            jumlah: perubahan,
            harga_satuan: product.harga_beli,
            total: perubahan * product.harga_beli,
            keterangan: keterangan || `Update stok (${tipe})`,
            user_id: req.user?.id || 1
        });

        res.json({
            success: true,
            message: `Stok berhasil diupdate (${tipe === 'masuk' ? '+' : '-'}${perubahan})`,
            data: {
                stok_sekarang: product.stok,
                stok_sebelumnya: stokLama,
                perubahan: tipe === 'masuk' ? perubahan : -perubahan
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};