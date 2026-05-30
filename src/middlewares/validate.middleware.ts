// src/common/middlewares/validate.middleware.ts
import type { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const invalidParams: Record<string, string> = {};
    errors.array().forEach((err) => {
      if (err.type === "field") {
        invalidParams[err.path] = err.msg;
      }
    });

    const error = Object.assign(new Error("Validation failed"), {
      status: 422,
      invalidParams,
    });

    next(error);
    return;
  }

  next();
};
