const sequelize = require('../config/database');
const User = require('./User');
const Category = require('./Category');
const Product = require('./Product');
const Transaction = require('./Transaction');
const Sale = require('./Sale');

module.exports = {
    sequelize,
    User,
    Category,
    Product,
    Transaction,
    Sale
};