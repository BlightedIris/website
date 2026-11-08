import { readFileSync } from 'fs';
import * as path from 'path';

export function get_json(file_path: string) {
  const root = Bun.env.ROOT_DIR ? Bun.env.ROOT_DIR : null
  
  if (!root) {
    throw new Error("ROOT_DIR environment variable not set!")
  }

  try {
    const data = readFileSync(path.join(root, file_path), 'utf8');
    return JSON.parse(data)
  } catch (err) {
    console.error(err);
    return ""
  }
}