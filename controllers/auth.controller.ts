import { Request, Response } from "express";
import { registerSchema } from "../schemas/auth.schema";
import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcrypt'
import { generateAccessToken, generateRefreshToken } from "../utils/auth";
const prisma = new PrismaClient()

export async function Login(req:Request, res:Response) {
  const { email, password } = req.body
  try {

    const user = await prisma.user.findFirst({
      where: { email }
    })

    if (!user) {
      return res.status(401).json({message:"User not found"})
    }

    const ifPasswordMatch = await bcrypt.compare(password, user.password)

    if (!ifPasswordMatch) {
      return res.status(401).json({message:'Invalid credentials'})
    }

    const accessToken = generateAccessToken(user.id)
    const refreshToken = generateRefreshToken(user.id)

    res.status(200).json({
      message: "credentials validated successfully",
      data: {
        accessToken,
        refreshToken
      }
    })
    
    await prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId: user.id,
        expiresAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        device: req.headers["user-agent"] ?? null
      }
    })
    
  } catch (error) {
    return res.status(500).json("internal server error")
  }
}

export async function Register(req: Request, res: Response) {
  const { email, password, first_name, last_name } = req.body
  
  try {

  // checking if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })
  
    if (existingUser) {
      return res.status(409).json({message: "Email already exists"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)
  
    const newUser = await prisma.user.create({
      data: {
        first_name,
        last_name,
        email,
        password: hashedPassword
      }
    })

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        email: newUser.email,
        first_name: newUser.first_name,
        last_name: newUser.last_name
      },
    });
  }
  catch (error) {
    return res.status(500).json("internal server error")
  }
}

export async function refreshToken(req: Request, res: Response) {
  
}
