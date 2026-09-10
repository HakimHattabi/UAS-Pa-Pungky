const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Category = require('./Category');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    kode_produk: {
        type: DataTypes.STRING(50),
        unique: true,
        allowNull: false
    },
    nama_produk: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    deskripsi: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    stok: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    stok_minimum: {
        type: DataTypes.INTEGER,
        defaultValue: 5
    },
    harga_beli: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    harga_jual: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    satuan: {
        type: DataTypes.STRING(50),
        defaultValue: 'pcs'
    },
    kategori: {
        type: DataTypes.ENUM('makanan', 'minuman', 'snack', 'lainnya'),
        allowNull: false
    },
    category_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Category,
            key: 'id'
        }
    },
    gambar: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
}, {
    tableName: 'products',
    timestamps: true
});

Product.belongsTo(Category, { foreignKey: 'category_id' });
Category.hasMany(Product, { foreignKey: 'category_id' });

module.exports = Product;