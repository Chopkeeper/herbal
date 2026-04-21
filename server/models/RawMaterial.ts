import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

export class RawMaterial extends Model {
  public id!: number;
  public code!: string;
  public name!: string;
  public description!: string;
  public unit!: string; // e.g., kg, L, pcs
  public safetyStock!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

RawMaterial.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    unit: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'kg',
    },
    safetyStock: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: 'raw_materials',
  }
);
