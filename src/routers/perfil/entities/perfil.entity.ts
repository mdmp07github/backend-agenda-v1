import { DataTypes, literal } from "sequelize";
import { sequelize } from "../../../database/connection";

const entity_perfil = sequelize.define("tb_perfil", {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  prf_prf_prs: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: false
  },
  prf_prf_aut: {
    type: DataTypes.STRING(1),
    allowNull: false,
    unique: false
  },
  prf_prf_vst: {
    type: DataTypes.STRING(3),
    allowNull: false,
    unique: false
  },
  prf_prf_num: {
    type: DataTypes.STRING(3),
    allowNull: false,
    unique: false
  },
  prf_prf_cmp: {
    type: DataTypes.STRING(3),
    allowNull: false,
    unique: false
  },
  prf_prf_pcs: {
    type: DataTypes.STRING(3),
    allowNull: false,
    unique: false
  },
  prf_prf_usu: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: false
  }
}, {
  tableName: 'tb_perfil',
  timestamps: true
})

export {
  entity_perfil
}

