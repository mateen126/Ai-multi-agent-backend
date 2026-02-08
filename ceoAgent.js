import { Agent, AgentContext, AgentResult } from './types.js';
import { callLLM } from '../models/llm.js';

export const ceoAgent: Agent = {
  name: 'CEO Agent',
  role: 'Understands the user request and breaks it into tasks for other agents.',

  async run(input: string, context: AgentContext): Promise<AgentResult> {
    const prompt = `
You are the CEO of an AI-powered company builder.
User request: "${input}"

Your job:
1. Understand what business or app the user wants.
2. Break it into clear technical tasks for a CTO agent.
3. Respond in JSON with:
   {
     "summary": "...",
     "tasks": [
       "task 1",
       "task 2"
     ]
   }
`;

    const response = await callLLM(prompt, {
      provider: 'openai',
      model: 'gpt-4.1-mini',
      maxTokens: 600,
    });

    return {
      messages: [response],
    };
  },
};
