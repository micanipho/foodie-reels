import { NextApiRequest, NextApiResponse } from 'next';
import { getUserIdFromRequest } from '@/lib/auth';
import { createVideo, getVideosFeed } from '@/services/video';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const userId = getUserIdFromRequest(req);
    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { title, description, videoUrl, thumbnailUrl } = req.body;

    if (!title || !videoUrl) {
      return res.status(400).json({ message: 'Title and video URL are required' });
    }

    try {
      const video = await createVideo({ userId, title, description, videoUrl, thumbnailUrl });
      return res.status(201).json({ video });
    } catch (error) {
      console.error('Video creation error:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  } else if (req.method === 'GET') {
    try {
      const take = req.query.take ? parseInt(req.query.take as string) : 10;
      const skip = req.query.skip ? parseInt(req.query.skip as string) : 0;
      const videos = await getVideosFeed(take, skip);
      return res.status(200).json({ videos });
    } catch (error) {
      console.error('Get videos feed error:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}