import prisma from '@/lib/prisma';
import { User } from '@prisma/client';

export async function createUser(username: string, email: string, passwordHash: string): Promise<User> {
  return prisma.user.create({
    data: {
      username,
      email,
      passwordHash,
    },
  });
}

export async function findUserByEmail(email: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { email },
  });
}

export async function findUserByUsername(username: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { username },
  });
}

export async function findUserById(id: string): Promise<User | null> {
  return prisma.user.findUnique({
    where: { id },
    select: { // Exclude sensitive information like passwordHash
      id: true,
      username: true,
      email: true,
      createdAt: true,
      updatedAt: true,
      _count: {
        select: {
          videos: true,
          likes: true,
          comments: true
        }
      }
    }
  });
}