// src/modules/contact/contact.validation.ts
import { body } from "express-validator";

export const contactValidation = [
  // body("turnstileToken").notEmpty().withMessage("Captcha token is required"),

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name must be at least 2 characters"),

  body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Invalid email address"),

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ min: 5 })
    .withMessage("Message must be at least 5 characters")
    .isLength({ max: 1000 })
    .withMessage("Message must be at most 1000 characters"),
];
