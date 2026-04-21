import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

export class PurchaseOrder extends Model {
  public id!: number;
  public poNumber!: string;
  public supplierName!: string;
  public totalAmount!: number;
  public status!: string; // 'Draft', 'Ordered', 'Received'
  public expectedDate!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

PurchaseOrder.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    poNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    supplierName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    totalAmount: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM('Draft', 'Ordered', 'Received'),
      defaultValue: 'Draft',
      allowNull: false,
    },
    expectedDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'purchase_orders',
  }
);
