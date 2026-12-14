// Pure lookup over the knowledge tree. No React, no browser.
import { categories, type Category } from "@/data/categories";

export type TreeNode = {
  kind: "subject" | "branch" | "micro";
  id: string;
  name: string;
  categoryId: string;
  categoryLetter: string;
  /** Domain · Subject · Branch, or the level the node sits at. */
  path: string;
};

export const treeIndex: TreeNode[] = (() => {
  const nodes: TreeNode[] = [];
  for (const c of categories) {
    for (const s of c.subjects) {
      nodes.push({
        kind: "subject",
        id: s.id,
        name: s.name,
        categoryId: c.id,
        categoryLetter: c.letter,
        path: c.name,
      });
      for (const b of s.branches) {
        nodes.push({
          kind: "branch",
          id: b.id,
          name: b.name,
          categoryId: c.id,
          categoryLetter: c.letter,
          path: `${c.name} · ${s.name}`,
        });
        for (const m of b.micro) {
          nodes.push({
            kind: "micro",
            id: m.id,
            name: m.name,
            categoryId: c.id,
            categoryLetter: c.letter,
            path: `${c.name} · ${s.name} · ${b.name}`,
          });
        }
      }
    }
  }
  return nodes;
})();

const byId = new Map(treeIndex.map((n) => [n.id, n]));

export function findNode(id: string): TreeNode | undefined {
  return byId.get(id);
}

/** Case-insensitive substring lookup on the node name. */
export function findNodes(query: string, limit = 20): TreeNode[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const out: TreeNode[] = [];
  for (const n of treeIndex) {
    if (n.name.toLowerCase().includes(q)) {
      out.push(n);
      if (out.length >= limit) break;
    }
  }
  return out;
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

/** Every branch and sub-field in one domain, in reading order. */
export function nodesUnder(categoryId: string): TreeNode[] {
  return treeIndex.filter((n) => n.categoryId === categoryId);
}

/** Domains that hold at least one node with a Hindi note. */
export function domainsWithNotes(notes: Record<string, { text: string }>): string[] {
  const seen = new Set<string>();
  for (const id of Object.keys(notes)) {
    const node = byId.get(id);
    if (node) seen.add(node.categoryId);
  }
  return [...seen].sort();
}
