export type KnowledgeTier = "domain" | "decision" | "spec";

export function cascadeTargets(tier: KnowledgeTier): KnowledgeTier[] {
  switch (tier) {
    case "domain":
      return ["decision", "spec"];
    case "decision":
      return ["spec"];
    case "spec":
      return [];
    default:
      return [];
  }
}

export function tierDirectory(tier: KnowledgeTier): string {
  switch (tier) {
    case "domain":
      return "docs/domain";
    case "decision":
      return "docs/decisions";
    case "spec":
      return "docs/specs";
  }
}

export interface DocumentFrontmatter {
  title: string;
  type: KnowledgeTier;
  tags: string[];
  created: string;
  updated: string;
}

export function renderDocumentFrontmatter(data: DocumentFrontmatter): string {
  return `---
title: "${data.title}"
type: ${data.type}
tags: [${data.tags.map(t => `"${t}"`).join(", ")}]
created: ${data.created}
updated: ${data.updated}
---
`;
}

export type ClashType = "contradiction" | "overlap" | "ambiguity" | "alignment-violation";

export interface ClashReport {
  type: ClashType;
  tier: KnowledgeTier;
  document: string;
  description: string;
}

export function detectClashes(
  changedTiers: KnowledgeTier[],
  docs: Map<KnowledgeTier, DocumentFrontmatter[]>
): ClashReport[] {
  const clashes: ClashReport[] = [];

  for (const tier of changedTiers) {
    const tierDocs = docs.get(tier) || [];
    
    for (const doc of tierDocs) {
      const higherTiers = getHigherTiers(tier);
      
      for (const higherTier of higherTiers) {
        const higherDocs = docs.get(higherTier) || [];
        
        for (const higherDoc of higherDocs) {
          const sharedTags = doc.tags.filter(t => higherDoc.tags.includes(t));
          if (sharedTags.length > 0) {
            // Check for potential alignment issues
            // This is a simplified check - real implementation would be more sophisticated
            if (doc.updated > higherDoc.updated) {
              clashes.push({
                type: "alignment-violation",
                tier: higherTier,
                document: higherDoc.title,
                description: `${doc.title} was updated after ${higherDoc.title}; verify alignment`
              });
            }
          }
        }
      }
    }
  }

  return clashes;
}

function getHigherTiers(tier: KnowledgeTier): KnowledgeTier[] {
  switch (tier) {
    case "domain":
      return [];
    case "decision":
      return ["domain"];
    case "spec":
      return ["domain", "decision"];
  }
}

export function renderClashReport(clashes: ClashReport[]): string {
  if (clashes.length === 0) {
    return "No clashes detected.";
  }

  const sections = clashes.map(c => 
    `- **${c.type}** in ${c.tier} "${c.document}": ${c.description}`
  );

  return `## Clash Check Warnings\n\n${sections.join("\n")}`;
}
