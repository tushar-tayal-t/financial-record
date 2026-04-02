import { config } from "../../config/env.js";
import { logger } from "../../utils/logger.js";
import type { User } from "./user.types.js";
import { findByEmail } from "./user.repository.js";
import bcrypt from "bcrypt";
import { hashPassword } from "../../utils/hashPassword.js";
import { redisClient } from "../../config/redis.js";


export const registerUserServices = async({email, name, role, phoneNumber, password, address}: User) => {
  const hashedPassword = await hashPassword(password);
  const existingUser = await findByEmail(email);
  if (existingUser) {
    throw new Error("User Already exist");
  }

  const redisData = {
    email,
    name,
    role,
    phoneNumber,
    password: hashedPassword,
    address
  }
  const redisKey = `register:${email}`
  await redisClient.setEx(redisKey, 5 * 60, JSON.stringify(redisData));

  // send an email

  
}

// export async function createUserService(userData: Omit<User, "id">): Promise<User> {
//   try {
//     const hashedPassword = await bcrypt.hash(userData.password, parseInt(config.BCRYPT_SALT_ROUNDS!));
//     const newUser = await createUserRepo({...userData, password: hashedPassword});
//     return newUser;
//   } catch(error: any) {
//     throw new Error("User creation failed");
//   }
// }

// export async function findUserByEmailService(email: string): Promise<User | null> {
//   return findByEmailRepo(email);
// }

// export async function findUserByIdService(id: number): Promise<User | null> {
//   return findUserByIdRepo(id);
// }