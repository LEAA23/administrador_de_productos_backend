import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import Product from "../models/Product.model";

dotenv.config();

const db = new Sequelize("administrador_productos", process.env.DATABASE_USER, process.env.DATABASE_PASSWORD, {
    host: "localhost",
    dialect: "postgres",
    port: Number(process.env.DATABASE_PORT),
    define: {
        timestamps: true
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    models: [__dirname + "/../models/**/*.ts"],
    logging: false
});


db.addModels([Product]);

export default db;