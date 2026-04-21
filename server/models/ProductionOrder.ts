import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

export class ProductionOrder extends Model {
  public id!: number;
  public workOrderNumber!: string;
  public materialId!: number; // Added relation
  public productName!: string;
  public targetQuantity!: number;
  public unit!: string;
  public status!: string; // 'Planned', 'In Process', 'Pending QC', 'Completed'
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ProductionOrder.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    workOrderNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    materialId: {
      type: DataTypes.INTEGER,
      allowNull: true, // true to not break existing data immediately
    },
    productName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    targetQuantity: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    unit: {
      type: DataTypes.STRING,
      defaultValue: 'pcs',
    },
    status: {
      type: DataTypes.ENUM('Planned', 'In Process', 'Pending QC', 'Completed'),
      defaultValue: 'Planned',
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'production_orders',
  }
);
