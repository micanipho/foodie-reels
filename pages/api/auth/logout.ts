import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  // For a JWT-based system, logout primarily means
  // instructing the client to discard its token.
  // The server remains stateless.
  res.status(200).json({ message: 'Logged out successfully (client should discard token).' });
}