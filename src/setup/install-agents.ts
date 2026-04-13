import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const AGENT_NAMES = ["feat-orchestrator", "fix-orchestrator", "refactor-orchestrator", "docs-orchestrator"] as const;

export async function installAgents(projectRoot: string): Promise<string[]> {
  const agentsDir = join(projectRoot, ".pi/agents");
  await mkdir(agentsDir, { recursive: true });

  const installed: string[] = [];

  for (const name of AGENT_NAMES) {
    const templatePath = join(__dirname, "../../templates/agents", `${name}.md`);
    const targetPath = join(agentsDir, `${name}.md`);
    
    const content = await readFile(templatePath, "utf8");
    await writeFile(targetPath, content);
    installed.push(targetPath);
  }

  return installed;
}
