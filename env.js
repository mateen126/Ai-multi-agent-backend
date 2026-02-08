import dotenv from 'dotenv';
dotenv.config();

export const config = {
  openaiKey: process.env.OPENAI_API_KEY || '',
  anthropicKey: process.env.ANTHROPIC_API_KEY || '',
  groqKey: process.env.GROQ_API_KEY || '',
};
