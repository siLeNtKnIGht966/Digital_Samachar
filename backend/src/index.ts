import { Hono } from 'hono'


import { withAccelerate } from '@prisma/extension-accelerate'
import { PrismaClient } from './generated/prisma/client'

export interface Env {
  DATABASE_URL: string;
}

const app = new Hono()






app.post("/api/v1/signup",(c) => {
  const prisma = new PrismaClient({
    datasourceUrl: c.env.DATABASE_URL,
}).$extends(withAccelerate())

  return c.text("Signup route")
} )
export default app
