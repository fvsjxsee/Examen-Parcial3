import type { Request, Response } from "express";
import { UniqueConstraintError } from "sequelize";
import { Category } from "../models/index.ts";

export class CategoryController {
  public async getCategories(req: Request, res: Response) {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const offset = (page - 1) * limit;

      const total = await Category.count();
      
      const categories = offset < total
        ? await Category.findAll({
            attributes: ["id", "name", "description"],
            order: [["id", "ASC"]],
            limit,
            offset,
          })
        : [];

      res.status(200).json({
        categories,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createCategory(req: Request, res: Response) {
    try {
      const { name, description } = req.body;
      const category = await Category.create({ name, description });

      res.status(201).json({
        id: category.id,
        name: category.name,
        description: category.description,
      });
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return res.status(409).json({ message: "category name already exists" });
      }
      res.status(500).json({ message: "internal server error" });
    }
  }
}
