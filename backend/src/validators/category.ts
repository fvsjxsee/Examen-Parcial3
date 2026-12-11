import { body } from "express-validator";

// Veriffy type of text
const requiredText = (field: string) =>
    body(field)
        .custom((value) => typeof value === 'string').withMessage(`${field} must be a string`).bail()
        .customSanitizer((value: string) => value.trim())
        .notEmpty().withMessage(`${field} is required`).bail();

export const createCategoryValidator = [
    requiredText('name')
        // [...value] is used for cont characters in MYSQL
        .custom((value: string) => [...value].length <= 255).withMessage('name must have at most 255 characters'),
    requiredText('description'),
];
