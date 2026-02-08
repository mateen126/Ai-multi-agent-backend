import OpenAI from 'openai';
import axios from 'axios';
import { config } from '../config/env.js';

const openai = new OpenAI({ apiKey: config.openaiKey });

export type LLMProvider = 'openai' | 'anthropic' | 'groq';

export interface LLMOptions {
  provider?: LLMProvider;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export async function callLLM(prompt: string, options: LLMOptions = {}) {
  const provider = options.provider || 'openai';

  if (provider === 'openai') {
    const completion = await openai.chat.completions.create({
      model: options.model || 'gpt-4.1-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: options.maxTokens || 800,
      temperature: options.temperature ?? 0.3,
    });

    return completion.choices[0]?.message?.content || '';
  }

  if (provider === 'anthropic') {
    throw new Error('Anthropic not implemented yet');
  }

  if (provider === 'groq') {
    throw new Error('Groq not implemented yet');
  }

  throw new Error('Unknown provider');
}
