import path from "path";
import { readFileSync } from "fs";
import { Startup } from "../../types/startup";

export function loadStartups(): Startup[] {
  const filePath = path.join(process.cwd(), "data", "startups-full.json");
  try {
    const raw = readFileSync(filePath, "utf8");
    return JSON.parse(raw) as Startup[];
  } catch {
    return [];
  }
}
