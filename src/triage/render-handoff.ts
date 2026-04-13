export interface HandoffData {
  trigger: string;
  type: "feat" | "fix" | "refactor" | "docs";
  branch: string;
  baseBranch: string;
  created: string;
  relatedFiles: string[];
  relevantDocs: string[];
  relatedIssues: string[];
  scope: string;
  linearIssue?: string;
}

export function renderHandoff(data: HandoffData): string {
  const frontmatter = `---
trigger: "${data.trigger}"
type: ${data.type}
branch: ${data.branch}
base-branch: ${data.baseBranch}
created: ${data.created}
${data.linearIssue ? `linear-issue: ${data.linearIssue}\n` : ""}---
`;

  const sections = [
    "## Related Files",
    data.relatedFiles.length > 0
      ? data.relatedFiles.map(f => `- ${f}`).join("\n")
      : "None discovered yet.",
    "",
    "## Relevant Docs",
    data.relevantDocs.length > 0
      ? data.relevantDocs.map(d => `- ${d}`).join("\n")
      : "None — knowledge base does not cover this area yet.",
    "",
    "## Related Issues",
    data.relatedIssues.length > 0
      ? data.relatedIssues.map(i => `- ${i}`).join("\n")
      : "None — no related issues found.",
    "",
    "## Scope",
    data.scope,
  ];

  return `${frontmatter}\n${sections.join("\n")}\n`;
}

export function generateBranchName(type: HandoffData["type"], description: string): string {
  const short = description
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .split(/\s+/)
    .slice(0, 4)
    .join("-");
  return `${type}/${short}`;
}
