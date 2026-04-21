import sequelize from '../config/database';
import { User } from './User';
import { RawMaterial } from './RawMaterial';
import { Inventory } from './Inventory';
import { PurchaseOrder } from './PurchaseOrder';
import { ProductionOrder } from './ProductionOrder';
import bcrypt from 'bcryptjs';

export async function initDb() {
  // Sync all models (use force: false in production!)
  await sequelize.sync({ force: false, alter: true });

  // Seed default admin user if none exists
  const count = await User.count();
  if (count === 0) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      username: 'admin',
      password: hashedPassword,
      role: 'Admin',
    });
    console.log('Default admin user created.');
  }
}

RawMaterial.hasMany(Inventory, { foreignKey: 'materialId' });
Inventory.belongsTo(RawMaterial, { foreignKey: 'materialId' });

RawMaterial.hasMany(ProductionOrder, { foreignKey: 'materialId' });
ProductionOrder.belongsTo(RawMaterial, { foreignKey: 'materialId' });

export { User, RawMaterial, Inventory, PurchaseOrder, ProductionOrder };
