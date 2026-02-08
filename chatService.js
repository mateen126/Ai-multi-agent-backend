import { ceoAgent } from '../agents/ceoAgent.js';
import { ctoAgent } from '../agents/ctoAgent.js';
import { AgentContext } from '../agents/types.js';

interface ChatInput {
  message: string;
  projectId?: string;
}

export async function handleChat(input: ChatInput) {
  const projectId = input.projectId || 'default-project';

  const context: AgentContext = {
    projectId,
    history: [],
  };

  // Step 1: CEO Agent analyzes the request
  const ceoResult = await ceoAgent.run(input.message, context);

  let tasks: string[] = [];

  // Try to parse CEO output as JSON
  try {
    const parsed = JSON.parse(ceoResult.messages[0]);
    tasks = parsed.tasks || [];
  } catch {
    // If parsing fails, treat the whole message as a single task
    tasks = [input.message];
  }

  const ctoMessages: string[] = [];

  // Step 2: CTO Agent executes each task
  for (const task of tasks) {
    const result = await ctoAgent.run(task, context);
    ctoMessages.push(...result.messages);
  }

  return {
    projectId,
    ceo: ceoResult.messages,
    cto: ctoMessages,
  };
}
