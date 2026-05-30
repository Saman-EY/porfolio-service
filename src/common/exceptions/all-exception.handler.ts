// middlewares/allExceptionHandler.ts
import type { Application, Request, Response, NextFunction } from "express";

interface AppError extends Error {
  status?: number;
  statusCode?: number;
  invalidParams?: Record<string, string>;
}

export function allExceptionHandler(app: Application) {
  app.use((err: AppError, req: Request, res: Response, next: NextFunction) => {
    const rawStatus = err?.status ?? err?.statusCode;
    const status = rawStatus && !isNaN(rawStatus) && rawStatus >= 200 && rawStatus <= 511 ? rawStatus : 500;

    const isDev = process.env.NODE_ENV === "development";

    res.status(status).json({
      message: err?.message ?? "Internal Server Error",
      ...(err?.invalidParams && { invalidParams: err.invalidParams }),
      ...(isDev && { stack: err?.stack }), // only expose stack in dev
    });
  });
}
