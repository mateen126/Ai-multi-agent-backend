import fs from 'fs';
import path from 'path';

const PROJECTS_ROOT = path.join(process.cwd(), 'projects');

export function getProjectPath(projectId: string) {
  return path.join(PROJECTS_ROOT, projectId);
}

export function ensureProjectDir(projectId: string) {
  const dir = getProjectPath(projectId);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function writeFile(projectId: string, filePath: string, content: string) {
  const base = ensureProjectDir(projectId);
  const fullPath = path.join(base, filePath);
  const dir = path.dirname(fullPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(fullPath, content, 'utf-8');
}

export function readFile(projectId: string, filePath: string): string | null {
  const base = getProjectPath(projectId);
  const fullPath = path.join(base, filePath);

  if (!fs.existsSync(fullPath)) return null;

  return fs.readFileSync(fullPath, 'utf-8');
}
