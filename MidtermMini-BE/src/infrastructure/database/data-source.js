const { DataSource } = require('typeorm');
const ProductEntity = require('../../entities/Product.entity');
require('dotenv').config();

// TODO: Import entities here once they are created. Example:
// const Product = require('../../domain/entities/Product');

const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'MidtermDB',
  synchronize: false, // Set to true for development only if you want TypeORM to auto-create tables
  logging: true,
  entities: [
    ProductEntity
  ],
  subscribers: [],
  migrations: [],
});

module.exports = {
  AppDataSource,
};
