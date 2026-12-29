import { DataTypes, literal } from "sequelize";
import { sequelize } from "../../../database/connection";

const entity_actividad = sequelize.define("tb_actividad", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  atd_atd_num: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  },
  atd_atd_plc: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: false
  },
  atd_atd_des: {
    type: DataTypes.STRING(250),
    allowNull: false,
    unique: false
  },
  atd_atd_fyh: {
    type: DataTypes.DATE,
    allowNull: false,
    unique: false
  },
  atd_atd_deu: {
    type: DataTypes.STRING(12),
    allowNull: false,
    unique: false
  },
  atd_atd_std: {
    type: DataTypes.STRING(1),
    allowNull: false,
    unique: false,
    defaultValue: 'N',
  },
  atd_atd_usu: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  }
}, {
  tableName: 'tb_actividad',
  timestamps: true
})

export {
  entity_actividad
}