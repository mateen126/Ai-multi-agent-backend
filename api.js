import { Router } from 'express';
import { handleChat } from '../services/chatService.js';

export const router = Router();

router.post('/chat', async (req, res) => {
  try {
    const { message, projectId } = req.body;
    const result = await handleChat({ message, projectId });
    res.json(result);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
