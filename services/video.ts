import prisma from '@/lib/prisma';
import { Video } from '@prisma/client';

interface CreateVideoPayload {
  userId: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
}

export async function createVideo(data: CreateVideoPayload): Promise<Video> {
  return prisma.video.create({
    data: {
      userId: data.userId,
      title: data.title,
      description: data.description,
      videoUrl: data.videoUrl,
      thumbnailUrl: data.thumbnailUrl,
    },
  });
}

export async function getVideosFeed(take: number = 10, skip: number = 0): Promise<Video[]> {
  return prisma.video.findMany({
    take,
    skip,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
      _count: {
        select: {
          likes: true,
          comments: true,
        },
      },
    },
  });
}

export async function getVideoById(id: string, userId?: string): Promise<Video | null> {
  const video = await prisma.video.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
      likes: userId ? {
        where: { userId } // Check if the current user has liked this video
      } : false, // Only include if userId is provided
      _count: {
        select: {
          likes: true,
          comments: true,
        },
      },
    },
  });

  if (!video) return null;

  // Add a boolean `isLiked` field
  const isLiked = userId ? video.likes.length > 0 : false;

  // Manually reconstruct the object to add isLiked and remove the raw likes array
  const { likes, ...rest } = video;
  return {
    ...rest,
    isLiked,
  } as unknown as Video; // Type assertion because Prisma's generated type won't know `isLiked`
}


export async function getVideosByUserId(userId: string): Promise<Video[]> {
  return prisma.video.findMany({
    where: { userId },
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
      _count: {
        select: {
          likes: true,
          comments: true,
        },
      },
    },
  });
}