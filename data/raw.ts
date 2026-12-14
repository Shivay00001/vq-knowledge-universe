// Raw seed helpers for the domain tree. Two levels minimum for every domain;
// three levels (micro-branches) for A, B, C, H, I, J, K.

export type RawBranch = { n: string; m?: string[] };
export type RawSubject = { n: string; b: RawBranch[] };

/** branch: name plus a pipe-separated list of micro-branches */
export const b = (n: string, m?: string): RawBranch => ({
  n,
  m: m ? m.split("|").map((x) => x.trim()).filter(Boolean) : undefined,
});

/** subject with its branches */
export const S = (n: string, ...b: RawBranch[]): RawSubject => ({ n, b });
