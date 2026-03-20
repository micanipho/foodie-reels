import { NextApiRequest, NextApiResponse } from 'next';
import { hashPassword, generateToken } from '@/lib/auth';
import { createUser, findUserByEmail, findUserByUsername } from '@/services/user';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Username, email, and password are required' });
  }

  try {
    // Check if user already exists
    if (await findUserByEmail(email)) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    if (await findUserByUsername(username)) {
      return res.status(409).json({ message: 'Username already taken' });
    }

    const passwordHash = await hashPassword(password);
    const user = await createUser(username, email, passwordHash);
    const token = generateToken(user.id);

    // Exclude passwordHash from the response
    const { passwordHash: _, ...userWithoutPassword } = user;

    res.status(201).json({ user: userWithoutPassword, token });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}