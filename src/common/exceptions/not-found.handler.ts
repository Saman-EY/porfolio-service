import type { Application, Request, Response, NextFunction } from "express";

export function notFoundHandler(app: Application): void {
  app.use((req: Request, res: Response, next: NextFunction) => {
    const err = Object.assign(new Error(`Route ${req.method} ${req.path} not found`), {
      status: 404,
    });
    next(err);
  });
}
