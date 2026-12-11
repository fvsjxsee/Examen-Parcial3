import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

interface ICategory extends Model {
    id: number,
    name: string,
    description: string,
}

const Category = sequelize.define<ICategory>(
    "Category",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: "categories_name_unique",
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
    },
    { timestamps: true },
);

export default Category;
