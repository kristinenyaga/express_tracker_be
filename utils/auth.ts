import jwt from 'jsonwebtoken'
import dotenv from "dotenv"
dotenv.config();

export function generateAccessToken(userId: string) {
  const secret = process.env.ACCESS_TOKEN_SECRET;
  if (!secret) throw new Error("ACCESS_TOKEN_SECRET is not defined");

  return jwt.sign(
    { userId },
    secret,
    { expiresIn: "15m" }
  );
}
export function generateRefreshToken(userId: string) {
  const secret = process.env.REFRESH_TOKEN_SECRET;
  if (!secret) throw new Error("REFRESH_TOKEN_SECRET is not defined");

  return jwt.sign(
    { userId },
    secret,
    { expiresIn: "2d" }
  );
} 
