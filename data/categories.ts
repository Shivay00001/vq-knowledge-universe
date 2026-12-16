import type { RawSubject } from "./raw";
import { rawA, rawB, rawC, rawD, rawE, rawF, rawG, rawH } from "./categories-a";
import { rawI, rawJ, rawK, rawL, rawM, rawN, rawO, rawP, futureDomains } from "./categories-b";
import { extras } from "./expand";
import { notes, type Note } from "./notes";

export type Branch = { id: string; name: string; note?: Note; micro: MicroBranch[] };
export type MicroBranch = { id: string; name: string; path: string; note?: Note };
export type Subject = { id: string; name: string; branches: Branch[] };
export type Category = {
  id: string;
  letter: string;
  name: string;
  blurb: string;
  volumeId?: string;
  subjects: Subject[];
};

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’'"]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function build(
  letter: string,
  name: string,
  blurb: string,
  volumeId: string | undefined,
  raw: RawSubject[],
): Category {
  const cid = letter.toLowerCase();
  const subjects = raw.map((sub) => {
    const sid = `${cid}-${slug(sub.n)}`;
    return {
      id: sid,
      name: sub.n,
      branches: sub.b.map((br) => {
        const bid = `${sid}-${slug(br.n)}`;
        return {
          id: bid,
          name: br.n,
          note: notes[bid],
          micro: (br.m ?? []).map((m) => {
            const mid = `${bid}-${slug(m)}`;
            return {
              id: mid,
              name: m,
              path: `${name} · ${sub.n} · ${br.n}`,
              note: notes[mid],
            };
          }),
        };
      }),
    };
  });
  return { id: cid, letter, name, blurb, volumeId, subjects };
}

// The deeper second pass lives in expand.ts; the original seed stays untouched.
const all = (letter: string, raw: RawSubject[]) => [...raw, ...(extras[letter] ?? [])];

export const categories: Category[] = [
  build("A", "Universe & Cosmos", "Origin, structure and fate of everything that exists.", "1", all("a", rawA)),
  build("B", "Physics", "Matter, motion, fields and the rules beneath them.", "2", all("b", rawB)),
  build("C", "Chemistry", "How atoms bond, react and become materials and life.", "5", all("c", rawC)),
  build("D", "Biology", "Living systems from molecules to ecosystems.", "10", all("d", rawD)),
  build("E", "Human Body & Health", "The body, its failures, and the science of repair.", "11", all("e", rawE)),
  build("F", "Earth & Environment", "The planet as a working physical system.", "7", all("f", rawF)),
  build("G", "Mathematics", "Structure, proof and the language of models.", "19", all("g", rawG)),
  build("H", "Computer Science & Technology", "Computation, machines and the systems we build on them.", "20", all("h", rawH)),
  build("I", "Social Sciences", "How people live together, decide and change.", "26", all("i", rawI)),
  build("J", "Humanities", "Meaning, beauty, belief and the record of human thought.", "28", all("j", rawJ)),
  build("K", "Business & Management", "Value, organisations and the craft of running things.", "33", all("k", rawK)),
  build("L", "Engineering", "Designing physical systems that must not fail.", "34", all("l", rawL)),
  build("M", "Law & Justice", "Rules, rights and how societies settle conflict.", "35", all("m", rawM)),
  build("N", "Future & Advanced Fields", "Frontiers that are arriving faster than their ethics.", "37", all("n", rawN)),
  build("O", "Skill-Based Domains", "Capabilities that must be trained, not only read.", "36", all("o", rawO)),
  build("P", "Interdisciplinary & Meta Studies", "How knowledge is made, compared and kept.", undefined, all("p", rawP)),
];

export const futureDomainList = futureDomains;

// ---- computed counts -------------------------------------------------------
export const countBranches = (c: Category) =>
  c.subjects.reduce((n, s) => n + s.branches.length, 0);

export const countMicro = (c: Category) =>
  c.subjects.reduce((n, s) => n + s.branches.reduce((m, br) => m + br.micro.length, 0), 0);

export const countNodes = (c: Category) => c.subjects.length + countBranches(c) + countMicro(c);

export const totals = {
  domains: categories.length,
  subjects: categories.reduce((n, c) => n + c.subjects.length, 0),
  branches: categories.reduce((n, c) => n + countBranches(c), 0),
  micro: categories.reduce((n, c) => n + countMicro(c), 0),
  future: futureDomainList.length,
};

export const totalNodes = totals.subjects + totals.branches + totals.micro;

export const getCategory = (id: string) => categories.find((c) => c.id === id);

// Build-time validation of the map.
if (categories.length !== 16) throw new Error(`Universe must hold 16 domains, found ${categories.length}`);
if (categories.map((c) => c.letter).join("") !== "ABCDEFGHIJKLMNOP") {
  throw new Error("Domains must run A to P in order");
}
for (const c of categories) {
  if (!c.subjects.length) throw new Error(`Domain ${c.letter} has no subjects`);
  for (const s of c.subjects) {
    if (!s.branches.length) throw new Error(`Subject ${s.name} has no branches`);
  }
}
for (const letter of ["a", "b", "c", "h", "i", "j", "k"]) {
  const c = categories.find((x) => x.id === letter);
  if (!c || countMicro(c) === 0) throw new Error(`Domain ${letter.toUpperCase()} must have three levels`);
}

// Every note must attach to a node that exists, and every node id must be unique.
const nodeIds = new Set<string>();
for (const c of categories) {
  for (const s of c.subjects) {
    if (nodeIds.has(s.id)) throw new Error(`Duplicate node id ${s.id}`);
    nodeIds.add(s.id);
    for (const br of s.branches) {
      if (nodeIds.has(br.id)) throw new Error(`Duplicate node id ${br.id}`);
      nodeIds.add(br.id);
      for (const m of br.micro) {
        if (nodeIds.has(m.id)) throw new Error(`Duplicate node id ${m.id}`);
        nodeIds.add(m.id);
      }
    }
  }
}
for (const id of Object.keys(notes)) {
  if (!nodeIds.has(id)) throw new Error(`Note points at a missing node: ${id}`);
}

export const notesCount = Object.keys(notes).length;

// Every domain must carry at least 40 Hindi notes. A domain that falls short
// fails the build, so the shelf cannot quietly lose depth.
const notesByDomain: Record<string, number> = {};
for (const c of categories) {
  let n = 0;
  for (const s of c.subjects) {
    if (notes[s.id]) n += 1;
    for (const br of s.branches) {
      if (notes[br.id]) n += 1;
      for (const m of br.micro) if (notes[m.id]) n += 1;
    }
  }
  notesByDomain[c.letter] = n;
  if (n < 40) throw new Error(`Domain ${c.letter} has ${n} Hindi notes, needs at least 40`);
}
export { notesByDomain };
if (notesCount < 640) throw new Error(`Hindi notes must number at least 640, found ${notesCount}`);
