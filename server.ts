import app from './app';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient()

const PORT = 3000

async function startServer() {
  try {
    await prisma.$connect()
    console.log('Connected to the database successfully.')
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    })
  }
  catch (error) {
    console.error('Error starting server:', error)
  }
}

startServer()