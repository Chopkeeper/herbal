import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import { RawMaterial } from './RawMaterial';

export class Inventory extends Model {
  public id!: number;
  public materialId!: number;
  public batchNumber!: string;
  public quantity!: number;
  public location!: string;
  public expiryDate!: Date;
  public status!: string; // e.g., Pending QC, Approved, Rejected
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Inventory.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    materialId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: RawMaterial,
        key: 'id',
      },
    },
    batchNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    expiryDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('Pending QC', 'Approved', 'Rejected'),
      defaultValue: 'Pending QC',
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'inventory',
  }
);

RawMaterial.hasMany(Inventory, { foreignKey: 'materialId' });
Inventory.belongsTo(RawMaterial, { foreignKey: 'materialId' });
