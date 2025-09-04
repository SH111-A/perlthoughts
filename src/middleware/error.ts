import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err);

  const statusCode = (err as any).status || 500;
  const message = (err as any).message || "Internal Server Error";

  res.status(statusCode).json({
    error: true,
    message,
  });
};
