import { Sequelize } from 'sequelize';
import path from 'path';

// Use SQLite for development to make it easy to run.
// Can be changed to MySQL later.
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(process.cwd(), 'herbal_erp.sqlite'),
  logging: false, // Set to console.log to see SQL queries
});

export default sequelize;
