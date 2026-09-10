const { User, Category, Product, Transaction, Sale } = require('../models');
const bcrypt = require('bcryptjs');

async function seedDatabase() {
    try {
        console.log('🔄 Memeriksa data...');

        const userCount = await User.count();
        if (userCount > 0) {
            console.log('✅ Data sudah ada, skip seeding');
            return;
        }

        console.log('🔄 Menambahkan data awal...');

        // 1. Users
        const users = await User.bulkCreate([
            {
                username: 'admin',
                email: 'admin@kasir.com',
                password: await bcrypt.hash('admin123', 10),
                name: 'Administrator',
                role: 'admin'
            },
            {
                username: 'kasir1',
                email: 'kasir@kasir.com',
                password: await bcrypt.hash('kasir123', 10),
                name: 'Kasir Utama',
                role: 'kasir'
            }
        ]);

        // 2. Categories
        const categories = await Category.bulkCreate([
            { name: 'Makanan', description: 'Produk makanan ringan dan berat', icon: 'fa-utensils' },
            { name: 'Minuman', description: 'Produk minuman kemasan', icon: 'fa-coffee' },
            { name: 'Snack', description: 'Camilan dan kudapan', icon: 'fa-cookie-bite' },
            { name: 'Kebutuhan Pokok', description: 'Sembako dan kebutuhan dasar', icon: 'fa-shopping-basket' },
            { name: 'Rokok', description: 'Produk tembakau', icon: 'fa-smoking' },
            { name: 'Lainnya', description: 'Produk lainnya', icon: 'fa-box' }
        ]);

        // 3. Products - 25+ produk lengkap
        const productsData = [
            // Makanan
            { kode_produk: 'PRD-MKN-001', nama_produk: 'Indomie Goreng', deskripsi: 'Mie instan goreng rasa ayam bawang', stok: 150, stok_minimum: 20, harga_beli: 2500, harga_jual: 3500, satuan: 'pcs', kategori: 'makanan', category_id: 1 },
            { kode_produk: 'PRD-MKN-002', nama_produk: 'Indomie Kuah', deskripsi: 'Mie instan kuah rasa ayam spesial', stok: 120, stok_minimum: 15, harga_beli: 2500, harga_jual: 3500, satuan: 'pcs', kategori: 'makanan', category_id: 1 },
            { kode_produk: 'PRD-MKN-003', nama_produk: 'Mie Sedap Goreng', deskripsi: 'Mie instan goreng rasa soto', stok: 100, stok_minimum: 15, harga_beli: 2300, harga_jual: 3200, satuan: 'pcs', kategori: 'makanan', category_id: 1 },
            { kode_produk: 'PRD-MKN-004', nama_produk: 'Roti Tawar Sari Roti', deskripsi: 'Roti tawar putih 400gr', stok: 50, stok_minimum: 10, harga_beli: 8000, harga_jual: 12000, satuan: 'bungkus', kategori: 'makanan', category_id: 1 },
            { kode_produk: 'PRD-MKN-005', nama_produk: 'Nasi Goreng Instan', deskripsi: 'Nasi goreng instant kemasan', stok: 80, stok_minimum: 10, harga_beli: 5000, harga_jual: 7500, satuan: 'pcs', kategori: 'makanan', category_id: 1 },
            // Minuman
            { kode_produk: 'PRD-MNM-001', nama_produk: 'Aqua 600ml', deskripsi: 'Air mineral kemasan 600ml', stok: 200, stok_minimum: 30, harga_beli: 3000, harga_jual: 4500, satuan: 'botol', kategori: 'minuman', category_id: 2 },
            { kode_produk: 'PRD-MNM-002', nama_produk: 'Aqua 1500ml', deskripsi: 'Air mineral kemasan 1500ml', stok: 80, stok_minimum: 15, harga_beli: 5000, harga_jual: 7500, satuan: 'botol', kategori: 'minuman', category_id: 2 },
            { kode_produk: 'PRD-MNM-003', nama_produk: 'Coca Cola 330ml', deskripsi: 'Minuman ringan cola kaleng', stok: 100, stok_minimum: 20, harga_beli: 5000, harga_jual: 7500, satuan: 'kaleng', kategori: 'minuman', category_id: 2 },
            { kode_produk: 'PRD-MNM-004', nama_produk: 'Fanta 330ml', deskripsi: 'Minuman ringan jeruk kaleng', stok: 90, stok_minimum: 15, harga_beli: 5000, harga_jual: 7500, satuan: 'kaleng', kategori: 'minuman', category_id: 2 },
            { kode_produk: 'PRD-MNM-005', nama_produk: 'Teh Pucuk Harum 350ml', deskripsi: 'Teh botol rasa melati', stok: 150, stok_minimum: 25, harga_beli: 2500, harga_jual: 3800, satuan: 'botol', kategori: 'minuman', category_id: 2 },
            { kode_produk: 'PRD-MNM-006', nama_produk: 'Kopi Kapal Api 100gr', deskripsi: 'Kopi bubuk kemasan 100gr', stok: 40, stok_minimum: 8, harga_beli: 12000, harga_jual: 16500, satuan: 'bungkus', kategori: 'minuman', category_id: 2 },
            { kode_produk: 'PRD-MNM-007', nama_produk: 'Susu Ultra 1L', deskripsi: 'Susu UHT plain 1L', stok: 60, stok_minimum: 10, harga_beli: 14000, harga_jual: 18000, satuan: 'kotak', kategori: 'minuman', category_id: 2 },
            // Snack
            { kode_produk: 'PRD-SNK-001', nama_produk: 'Biskuit Roma Kelapa', deskripsi: 'Biskuit kelapa 200gr', stok: 80, stok_minimum: 15, harga_beli: 5500, harga_jual: 7800, satuan: 'bungkus', kategori: 'snack', category_id: 3 },
            { kode_produk: 'PRD-SNK-002', nama_produk: 'Biskuit Oreo', deskripsi: 'Biskuit coklat dengan krim vanila', stok: 60, stok_minimum: 10, harga_beli: 8000, harga_jual: 12000, satuan: 'bungkus', kategori: 'snack', category_id: 3 },
            { kode_produk: 'PRD-SNK-003', nama_produk: 'Coklat Silverqueen', deskripsi: 'Coklat batang 85gr', stok: 50, stok_minimum: 8, harga_beli: 18000, harga_jual: 25000, satuan: 'pcs', kategori: 'snack', category_id: 3 },
            { kode_produk: 'PRD-SNK-004', nama_produk: 'Keripik Kentang Lay\'s', deskripsi: 'Keripik kentang rasa original 90gr', stok: 45, stok_minimum: 8, harga_beli: 12000, harga_jual: 16500, satuan: 'bungkus', kategori: 'snack', category_id: 3 },
            { kode_produk: 'PRD-SNK-005', nama_produk: 'Permen Kopiko', deskripsi: 'Permen kopi 50gr', stok: 70, stok_minimum: 12, harga_beli: 4500, harga_jual: 6500, satuan: 'bungkus', kategori: 'snack', category_id: 3 },
            // Kebutuhan Pokok
            { kode_produk: 'PRD-POK-001', nama_produk: 'Beras Sania 5kg', deskripsi: 'Beras premium 5kg', stok: 30, stok_minimum: 5, harga_beli: 55000, harga_jual: 75000, satuan: 'karung', kategori: 'lainnya', category_id: 4 },
            { kode_produk: 'PRD-POK-002', nama_produk: 'Minyak Goreng 1L', deskripsi: 'Minyak goreng kemasan 1L', stok: 40, stok_minimum: 8, harga_beli: 12000, harga_jual: 16000, satuan: 'botol', kategori: 'lainnya', category_id: 4 },
            { kode_produk: 'PRD-POK-003', nama_produk: 'Gula Pasir 1kg', deskripsi: 'Gula pasir putih 1kg', stok: 25, stok_minimum: 5, harga_beli: 12000, harga_jual: 15500, satuan: 'kg', kategori: 'lainnya', category_id: 4 },
            { kode_produk: 'PRD-POK-004', nama_produk: 'Telur Ayam 1kg', deskripsi: 'Telur ayam negeri 1kg', stok: 20, stok_minimum: 5, harga_beli: 22000, harga_jual: 28000, satuan: 'kg', kategori: 'lainnya', category_id: 4 },
            // Rokok
            { kode_produk: 'PRD-RK-001', nama_produk: 'Sampoerna Mild 16', deskripsi: 'Rokok kretek filter 16 batang', stok: 80, stok_minimum: 15, harga_beli: 18000, harga_jual: 25000, satuan: 'bungkus', kategori: 'lainnya', category_id: 5 },
            { kode_produk: 'PRD-RK-002', nama_produk: 'Djarum Super 12', deskripsi: 'Rokok kretek 12 batang', stok: 60, stok_minimum: 10, harga_beli: 15000, harga_jual: 21000, satuan: 'bungkus', kategori: 'lainnya', category_id: 5 },
            { kode_produk: 'PRD-RK-003', nama_produk: 'Marlboro Red 20', deskripsi: 'Rokok filter 20 batang', stok: 40, stok_minimum: 8, harga_beli: 28000, harga_jual: 36000, satuan: 'bungkus', kategori: 'lainnya', category_id: 5 }
        ];

        const products = await Product.bulkCreate(productsData);

        // 4. Transaksi Gudang
        await Transaction.bulkCreate([
            { kode_transaksi: 'TRX-202401-001', tanggal: '2024-01-05', tipe: 'masuk', product_id: 1, jumlah: 100, harga_satuan: 2500, total: 250000, keterangan: 'Pembelian stok awal', user_id: 1 },
            { kode_transaksi: 'TRX-202401-002', tanggal: '2024-01-10', tipe: 'masuk', product_id: 3, jumlah: 80, harga_satuan: 2300, total: 184000, keterangan: 'Pembelian stok awal', user_id: 1 },
            { kode_transaksi: 'TRX-202401-003', tanggal: '2024-01-15', tipe: 'masuk', product_id: 6, jumlah: 150, harga_satuan: 3000, total: 450000, keterangan: 'Pembelian stok awal', user_id: 1 },
            { kode_transaksi: 'TRX-202402-001', tanggal: '2024-02-03', tipe: 'masuk', product_id: 8, jumlah: 80, harga_satuan: 5000, total: 400000, keterangan: 'Restock minuman', user_id: 1 },
            { kode_transaksi: 'TRX-202402-002', tanggal: '2024-02-08', tipe: 'masuk', product_id: 22, jumlah: 50, harga_satuan: 18000, total: 900000, keterangan: 'Restock rokok', user_id: 1 },
            { kode_transaksi: 'TRX-202403-001', tanggal: '2024-03-02', tipe: 'masuk', product_id: 4, jumlah: 30, harga_satuan: 8000, total: 240000, keterangan: 'Restock roti', user_id: 1 }
        ]);

        // 5. Generate Sales Data (200+ transaksi)
        const paymentMethods = ['tunai', 'debit', 'qris', 'kredit'];
        const customerNames = ['Budi Santoso', 'Ani Wijaya', 'Siti Rahayu', 'Rudi Hermawan', 'Dewi Lestari', 'Andi Pratama', 'Sari Indah', 'Tono Saputra', 'Rina Sari', 'Agus Salim', 'Hakim Hattabi', 'Diana Putri', 'Fajar Ramadhan', 'Citra Dewi', 'Bayu Nugroho', 'Mega Sari', 'Hendra Kurniawan', 'Ratna Sari', 'Doni Setiawan', 'Lina Marlina'];

        const salesData = [];
        const productList = await Product.findAll();

        for (let i = 0; i < 200; i++) {
            const randomDate = new Date();
            randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 90));
            const dateStr = randomDate.toISOString().split('T')[0];

            const product = productList[Math.floor(Math.random() * productList.length)];
            const qty = Math.floor(Math.random() * 5) + 1;
            const diskon = Math.random() > 0.7 ? Math.floor(Math.random() * 25) : 0;
            const subtotal = qty * product.harga_jual;
            const totalDiskon = (subtotal * diskon) / 100;
            const total = subtotal - totalDiskon;

            salesData.push({
                kode_penjualan: `INV-${dateStr.replace(/-/g, '')}-${String(i + 1).padStart(4, '0')}`,
                tanggal: dateStr,
                product_id: product.id,
                jumlah: qty,
                harga_jual: product.harga_jual,
                subtotal: subtotal,
                diskon: diskon,
                total: total,
                metode_pembayaran: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
                nama_pelanggan: customerNames[Math.floor(Math.random() * customerNames.length)],
                user_id: Math.random() > 0.3 ? 2 : 1
            });

            product.stok -= qty;
            await product.save();
        }

        await Sale.bulkCreate(salesData);

        console.log('✅ Data berhasil ditambahkan!');
        console.log(`📊 Users: ${users.length}`);
        console.log(`📊 Categories: ${categories.length}`);
        console.log(`📊 Products: ${products.length}`);
        console.log(`📊 Transaksi Gudang: 6`);
        console.log(`📊 Penjualan: ${salesData.length}`);
        console.log('\n🔑 LOGIN CREDENTIALS:');
        console.log('=========================================');
        console.log('👑 ADMIN');
        console.log('   Email: admin@kasir.com');
        console.log('   Password: admin123');
        console.log('-----------------------------------------');
        console.log('👤 KASIR');
        console.log('   Email: kasir@kasir.com');
        console.log('   Password: kasir123');
        console.log('=========================================');

    } catch (error) {
        console.error('❌ Error:', error.message);
        throw error;
    }
}

module.exports = seedDatabase;