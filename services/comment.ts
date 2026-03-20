import prisma from '@/lib/prisma';
import { Comment } from '@prisma/client';

interface CreateCommentPayload {
  userId: string;
  videoId: string;
  content: string;
}

export async function addComment(data: CreateCommentPayload): Promise<Comment> {
  return prisma.comment.create({
    data: {
      userId: data.userId,
      videoId: data.videoId,
      content: data.content,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });
}

export async function getCommentsByVideoId(videoId: string, take: number = 10, skip: number = 0): Promise<Comment[]> {
  return prisma.comment.findMany({
    where: { videoId },
    orderBy: {
      createdAt: 'asc',
    },
    take,
    skip,
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });
}

export async function getCommentCountForVideo(videoId: string): Promise<number> {
  return prisma.comment.count({
    where: { videoId },
  });
}