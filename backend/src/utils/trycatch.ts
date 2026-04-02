import type { NextFunction, Request, RequestHandler, Response } from "express";

export const TryCatch = (
  controller: (req: Request, res: Response, next: NextFunction) => Promise<any>
): RequestHandler => 
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await controller(req, res, next);
    } catch(error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }