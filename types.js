export interface AgentContext {
  projectId: string;
  history: string[];
}

export interface AgentResult {
  messages: string[];
  actions?: any[];
}

export interface Agent {
  name: string;
  role: string;
  run(input: string, context: AgentContext): Promise<AgentResult>;
}
