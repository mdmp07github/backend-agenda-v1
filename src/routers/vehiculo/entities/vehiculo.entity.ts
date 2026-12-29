import { DataTypes, literal } from "sequelize";
import { sequelize } from "../../../database/connection";

const entity_vehiculo = sequelize.define("tb_vehiculo", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  vhl_vhl_num: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  },
  vhl_vhl_plc: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: false
  },
  vhl_vhl_cdt: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  },
  vhl_vhl_tlf: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: false
  },
  vhl_vhl_usu: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  }
}, {
  tableName: 'tb_vehiculo',
  timestamps: true,
  indexes: [
    {
      name: "uq_vehiculo_num_plc",
      unique: true,
      fields: ["vhl_vhl_num", "vhl_vhl_plc"]
    }
  ]
})

export {
  entity_vehiculo
}