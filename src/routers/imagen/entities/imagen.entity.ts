import { DataTypes, literal } from "sequelize";
import { sequelize } from "../../../database/connection";

const entity_imagen = sequelize.define("tb_imagen", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  img_img_num: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  },
  img_img_plc: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: false
  },
  img_img_des: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: false
  },
  img_img_tam: {
    type: DataTypes.STRING(25),
    allowNull: false,
    unique: false
  },
  img_img_tip: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: false
  },
  img_img_usu: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  }
}, {
  tableName: 'tb_imagen',
  timestamps: true
})

export {
  entity_imagen
}