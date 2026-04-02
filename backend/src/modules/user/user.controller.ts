import type { Request, Response } from "express";
import { logger } from "../../utils/logger.js";
import { TryCatch } from "../../utils/trycatch.js";
import { registerUserServices } from "./user.service.js";
// import { createUserService, findUserByEmailService } from "./user.service.js";

export const registerUserController = TryCatch(
  async(req, res) => {
    await registerUserServices(req.body);
  }
)

// export async function getEmailController(req: Request, res: Response): Promise<Response> {
//   try {
//     const {email} = req.params;
//     if (!email) {
//       return res.status(404).json({
//         success: false,
//         message: "Email not found",
//       }); 
//     }
//     const user = await findUserByEmailService(email as string);
//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }
//     return res.status(200).json({
//       success: true,
//       message: "User fetched successfully",
//       data: user
//     });
//   } catch(error: any) {
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Some server error",
//     });
//   }
// }
