import { Request, Response } from "express";
import { registerSchema } from "../schemas/auth.schema";
import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcrypt'
const prisma = new PrismaClient()

export async function Login(req:Request, res:Response) {
  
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
