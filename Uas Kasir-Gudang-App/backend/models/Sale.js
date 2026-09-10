const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Product = require('./Product');
const User = require('./User');

const Sale = sequelize.define('Sale', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    kode_penjualan: {
        type: DataTypes.STRING(50),
        unique: true,
        allowNull: false
    },
    tanggal: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    jumlah: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    harga_jual: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    diskon: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    metode_pembayaran: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    nama_pelanggan: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
}, {
    tableName: 'sales',
    timestamps: true
});

Sale.belongsTo(Product, { foreignKey: 'product_id' });
Product.hasMany(Sale, { foreignKey: 'product_id' });
Sale.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Sale, { foreignKey: 'user_id' });

module.exports = Sale;