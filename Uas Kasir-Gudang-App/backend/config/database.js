const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

const dbDir = path.join(__dirname, '../../database');
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(dbDir, 'kasir_gudang.sqlite'),
    logging: false,
    define: {
        timestamps: true,
        underscored: false
    }
});

module.exports = sequelize;