import prisma from '@/lib/prisma';
import { Like } from '@prisma/client';

export async function addLike(userId: string, videoId: string): Promise<Like | null> {
  try {
    return await prisma.like.create({
      data: {
        userId,
        videoId,
      },
    });
  } catch (error: any) {
    if (error.code === 'P2002') { // Unique constraint violation (user already liked video)
      return null;
    }
    throw error;
  }
}

export async function removeLike(userId: string, videoId: string): Promise<void> {
  await prisma.like.deleteMany({
    where: {
      userId,
      videoId,
    },
  });
}

export async function checkIfLiked(userId: string, videoId: string): Promise<boolean> {
  const like = await prisma.like.findUnique({
    where: {
      userId_videoId: { // Prisma's unique compound index field
        userId,
        videoId,
      },
    },
  });
  return !!like;
}

export async function getLikeCountForVideo(videoId: string): Promise<number> {
  return prisma.like.count({
    where: { videoId },
  });
}