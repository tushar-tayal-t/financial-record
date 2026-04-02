import type { Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { config } from "../config/env.js";
import { redisClient } from "../config/redis.js";

export const generateToken = async(id: string, res: Response) => {
  const accessToken = jwt.sign({id}, config.JWT_SECRET, {
    expiresIn: "15m"
  });

  const refreshToken = jwt.sign({id}, config.JWT_SECRET, {
    expiresIn: "7d"
  });

  const refreshTokenKey = `refresh_token:${id}`;
  await redisClient.setEx(refreshTokenKey, 7*24*60*60, refreshToken);

  res.cookie("accessToken", accessToken, {
    secure: true,
    httpOnly: true,
    sameSite: "none",
    maxAge: 15 * 60 * 1000
  });

  res.cookie("accessToken", accessToken, {
    secure: true,
    httpOnly: true,
    sameSite: "none",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

export const verifyRefreshToken = async(token: string) => {
  try {
    const decode = jwt.verify(token, config.JWT_SECRET) as JwtPayload;
    const storedToken = `refresh_token:${decode.id}`;

    if (token !== storedToken) {
      return null;
    }
    return decode;
  } catch(error: any) {
    return null;
  }
}

export const generateAccessToken = async(id: string, res: Response) => {
  const accessToken = jwt.sign({id}, config.JWT_SECRET, {
    expiresIn: "15m"
  });

  res.cookie("accessToken", accessToken, {
    secure: true,
    httpOnly: true,
    sameSite: "none",
    maxAge: 15 * 60 * 1000
  });
}