import prisma from "../../config/db.js";
import type { User } from "./user.types.js";

export const findByEmail = async(email: string) => {
  return prisma.user.findUnique({
    where: {email}
  })
}