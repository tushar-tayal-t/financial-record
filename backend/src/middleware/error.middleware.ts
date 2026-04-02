import type { NextFunction, Request, Response } from "express";

function errorHandler (
  err: any, 
  req: Request, 
  res: Response, 
  next: NextFunction
) {
  console.log(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
    timestamp: new Date()
  });
}

export default errorHandler;