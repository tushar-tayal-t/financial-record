import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

const addressSchema = z.object({
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string(),
  zipCode: z.string(),
  country: z.string()
});

export const createUserSchema = z
  .object({
    email: z.string().check(z.email({message: "Please enter valid email"})),
    name: z.string().min(3, {message: "Name must have atleast 3 characters"}),
    role: z.string(),
    phoneNumber: z
      .string()
      .min(10, {message: "Phone number must have 10 digits"})
      .max(15, { message: "Phone number is too long" }),
    password: z.string().min(8, {message: "Password must have atleast 8 characters"}),
    confirmPassword: z.string().min(8, {message: "Password must have atleast 8 characters"}),
    address: addressSchema
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"]
  });

export const validateRegisterUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const validation = createUserSchema.safeParse(req.body);
    if (!validation.success) {
      const zodError = validation.error;
      let firstErrorMessage = "Validation failed";
      let allErrors: any[] = [];
      if (zodError.issues && Array.isArray(zodError.issues)) {
        allErrors = zodError.issues.map((issue) => ({
          field: issue.path ? issue.path.join(".") : "unknown",
          message: issue.message || "Validation error",
          code: issue.code
        }));
        firstErrorMessage = allErrors[0]?.message || firstErrorMessage
      }
      return res.status(400).json({
        success: false,
        name: firstErrorMessage,
        message: allErrors
      });
    }
    next();
  } catch(error: any) {
    res.status(400).json({
      success: false,
      message: error.errors.map((e: any) => e.message).join(", ") || "Zod validation failed",
    });
  }
}