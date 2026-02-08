import { Agent, AgentContext, AgentResult } from './types.js';
import { callLLM } from '../models/llm.js';
import { writeFile } from '../tools/fileSystem.js';

export const ctoAgent: Agent = {
  name: 'CTO Agent',
  role: 'Takes tasks and generates code/files for the project.',

  async run(input: string, context: AgentContext): Promise<AgentResult> {
    const prompt = `
You are a senior full-stack developer.
You are working inside a multi-file project.
Task: ${input}

Return ONLY a JSON object with:
{
  "files": [
    {
      "path": "relative/path/file.ext",
      "content": "file content here"
    }
  ]
}
`;

    const response = await callLLM(prompt, {
      provider: 'openai',
      model: 'gpt-4.1-mini',
      maxTokens: 1200,
    });

    let parsed: any;
    try {
      parsed = JSON.parse(response);
    } catch {
      throw new Error('CTO Agent returned invalid JSON');
    }

    if (parsed.files && Array.isArray(parsed.files)) {
      for (const file of parsed.files) {
        writeFile(context.projectId, file.path, file.content);
      }
    }

    return {
      messages: ['Files generated/updated successfully.'],
      actions: parsed.files || [],
    };
  },
};
