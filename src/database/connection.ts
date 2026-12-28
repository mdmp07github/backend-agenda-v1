import { Sequelize } from "sequelize";
import * as dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(
  process.env.POSTGRES_DATABASE || "",
  process.env.POSTGRES_USERNAME || "",
  process.env.POSTGRES_PASSWORD || "",
  {
    host: process.env.POSTGRES_HOST,
    dialect: 'postgres',
    port: parseInt(process.env.POSTGRES_PORT || "5432", 10),
    dialectOptions: {
      ssl: (String(process.env.POSTGRES_SSL).toLowerCase() === 'true')
        ? {
          require: true,
          rejectUnauthorized: false,
        }
        : false,
    }
  }
)

export {
  sequelize
}