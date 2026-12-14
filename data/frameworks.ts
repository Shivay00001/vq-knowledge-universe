export type Step = { id: string; title: string; instruction: string; prompt: string };
export type Phase = {
  id: string;
  name: string;
  days: number | null;
  description: string;
  overlap?: string;
};

export const macroSteps: Step[] = [
  {
    id: "m1",
    title: "Origin",
    instruction:
      "Open with where the subject came from. Name the first people, the first problem and the moment the field stopped being a guess.",
    prompt:
      "Write the origin section for [SUBJECT]. Cover the first documented questions, the people who changed the direction, and the dated moment the field became a discipline. No invented names or dates.",
  },
  {
    id: "m2",
    title: "Evolution",
    instruction:
      "Trace the field from its origin to now in stages. Each stage needs one cause and one consequence.",
    prompt:
      "Write the evolution of [SUBJECT] as a dated sequence of stages. For each stage give the cause, the change it produced, and what became possible afterwards.",
  },
  {
    id: "m3",
    title: "Fundamental Concepts",
    instruction:
      "Define the ten to fifteen core ideas a reader must hold. Define, do not describe.",
    prompt:
      "List and define the fundamental concepts of [SUBJECT]. For each: a one-sentence definition, why it is needed, and one common misunderstanding.",
  },
  {
    id: "m4",
    title: "Branch Breakdown",
    instruction:
      "Draw the tree. Every branch gets one line that says what it studies and what it does not.",
    prompt:
      "Break [SUBJECT] into its branches. For each branch: scope, central question, and what it excludes. Output as a tree.",
  },
  {
    id: "m5",
    title: "Modern Science Explanation",
    instruction:
      "Explain the current model in plain language first, then in precise language. Keep the two clearly separate.",
    prompt:
      "Explain the modern scientific account of [SUBJECT] twice: once in plain language for a smart beginner, once in precise technical language. Mark where the two descriptions differ.",
  },
  {
    id: "m6",
    title: "Real-life Applications",
    instruction:
      "Show where this knowledge changes a decision a normal person or working professional makes.",
    prompt:
      "Give real applications of [SUBJECT]. For each: the decision it changes, who makes that decision, and what goes wrong without the knowledge.",
  },
  {
    id: "m7",
    title: "Experiments & Proofs with citations",
    instruction:
      "Name the decisive experiments and the papers behind them. Verify every citation against the original record before publishing.",
    prompt:
      "List the decisive experiments and key papers for [SUBJECT] with title, authors, year and journal. Mark each as VERIFIED or NEEDS CHECK. Do not produce any citation you cannot confirm; write 'citation unverified' instead.",
  },
  {
    id: "m8",
    title: "Models, Diagrams, Frameworks",
    instruction:
      "Give the reader a structure they can redraw from memory. Describe each diagram in words so it can be rebuilt.",
    prompt:
      "Provide models and diagrams for [SUBJECT]. For each: what it shows, how to draw it in five steps, and the one thing it cannot show.",
  },
  {
    id: "m9",
    title: "Case Studies",
    instruction:
      "Three cases: one success, one failure, one disputed. State the lesson of each in one line.",
    prompt:
      "Write three case studies for [SUBJECT]: a success, a failure, a contested case. Each with context, decision, outcome and one-line lesson.",
  },
  {
    id: "m10",
    title: "Future Predictions",
    instruction:
      "Mark each prediction as near-term, mid-term or speculative, and say what evidence would change your mind.",
    prompt:
      "Give future directions for [SUBJECT] with horizon labels (near, mid, speculative) and, for each, the evidence that would falsify it.",
  },
  {
    id: "m11",
    title: "Summary & Key Takeaways",
    instruction:
      "One page that a reader could use alone. Twelve points maximum, no new material.",
    prompt:
      "Write a one-page summary of [SUBJECT] in at most twelve numbered points. Use only material already covered.",
  },
  {
    id: "m12",
    title: "Critical Questions for Readers",
    instruction:
      "Ask the questions the chapter did not settle. These are the bridge to the next volume.",
    prompt:
      "Write ten critical questions about [SUBJECT] that remain open, ordered from answerable-now to genuinely unsolved.",
  },
];

export const microSteps: Step[] = [
  {
    id: "t1",
    title: "Big Question",
    instruction: "State the single question this chapter answers, in one sentence.",
    prompt: "State the one question this chapter answers, in a single sentence of under 25 words.",
  },
  {
    id: "t2",
    title: "Simple Explanation",
    instruction: "Answer it for a smart reader with no background. No jargon without a gloss.",
    prompt: "Answer the big question in plain language for a smart reader with no background.",
  },
  {
    id: "t3",
    title: "Technical Explanation",
    instruction: "Give the precise account with definitions, units and conditions.",
    prompt: "Now give the precise technical account, with definitions, units and conditions of validity.",
  },
  {
    id: "t4",
    title: "Historical Background",
    instruction: "Who asked this first, and what blocked the answer?",
    prompt: "Give the historical background: who first asked this, what blocked progress, and what unblocked it.",
  },
  {
    id: "t5",
    title: "Modern Research Evidence",
    instruction: "Cite the current evidence. Verify each citation. Never invent a paper or DOI.",
    prompt:
      "Summarise the current research evidence with citations (title, authors, year, journal). Verify each one; if not verifiable, write 'citation unverified'.",
  },
  {
    id: "t6",
    title: "Examples",
    instruction: "Three concrete examples, at least one from outside the field.",
    prompt: "Give three concrete examples, one of them from outside the field.",
  },
  {
    id: "t7",
    title: "Story or Case Study",
    instruction: "One scene with a person, a decision and a consequence.",
    prompt: "Write one true story or case study: a scene, a decision, a consequence. No invented details.",
  },
  {
    id: "t8",
    title: "Diagram, Table or Flowchart",
    instruction: "Describe it so it can be drawn in five steps.",
    prompt: "Design one diagram or table that carries the chapter's structure. Describe how to draw it in five steps.",
  },
  {
    id: "t9",
    title: "Interdisciplinary Links",
    instruction: "Two other volumes this chapter touches, and the exact shared idea.",
    prompt: "Name two other volumes this chapter connects to, and state the exact shared idea.",
  },
  {
    id: "t10",
    title: "Current Limitations",
    instruction: "What the evidence cannot yet show. Be specific about the gap.",
    prompt: "State the current limitations: what the evidence cannot show, and why.",
  },
  {
    id: "t11",
    title: "Future Possibilities",
    instruction: "What would change in the next ten years, and what would prove it.",
    prompt: "Give three future possibilities with the evidence that would confirm each one.",
  },
  {
    id: "t12",
    title: "Action Exercises",
    instruction: "One or two exercises the reader can finish today.",
    prompt: "Write one or two exercises the reader can complete today, with a clear finished state.",
  },
];

export const chapterBlueprint: Step[] = [
  { id: "b1", title: "Origin", instruction: "Where the subject starts and why it started there.", prompt: "" },
  { id: "b2", title: "Timeline", instruction: "The dated spine of the field, stage by stage.", prompt: "" },
  { id: "b3", title: "Fundamentals", instruction: "The definitions and rules everything else uses.", prompt: "" },
  { id: "b4", title: "Branch Map", instruction: "The tree of subfields and what each one owns.", prompt: "" },
  { id: "b5", title: "Deep Dive", instruction: "One mechanism explained fully, not surveyed.", prompt: "" },
  { id: "b6", title: "Experiments & Evidence", instruction: "The decisive tests, with verified citations.", prompt: "" },
  { id: "b7", title: "Real-Life Systems", instruction: "Where this operates in the world today.", prompt: "" },
  { id: "b8", title: "Case Studies", instruction: "Success, failure, disputed case.", prompt: "" },
  { id: "b9", title: "Advanced Topics", instruction: "The frontier a serious reader should know.", prompt: "" },
  { id: "b10", title: "Synthesis", instruction: "How the parts form one argument.", prompt: "" },
  { id: "b11", title: "Cross-Discipline", instruction: "The links out, with the shared idea named.", prompt: "" },
  { id: "b12", title: "Future Pathways", instruction: "Open directions and what would settle them.", prompt: "" },
  { id: "b13", title: "Conclusion & Questions", instruction: "Close the argument and leave the open questions.", prompt: "" },
  { id: "b14", title: "Citations", instruction: "Verified references only. No fake DOIs, ever.", prompt: "" },
];

export const pipelineSteps: Step[] = [
  {
    id: "p1",
    title: "Topic Selection",
    instruction:
      "Pick the chapter from the volume's part list. Do not invent a topic outside the shelf; the 40 volumes are the map.",
    prompt:
      "I am writing chapter [N] of Volume [V]: [TITLE]. Confirm the single question this chapter answers and its place in the volume's argument.",
  },
  {
    id: "p2",
    title: "Subtopic Breakdown",
    instruction: "Break the chapter into 4–7 subtopics, each with one claim it must support.",
    prompt:
      "Break [CHAPTER] into 4–7 subtopics. For each: the claim it must support and the evidence type needed.",
  },
  {
    id: "p3",
    title: "AI Draft",
    instruction:
      "Draft the structure and the plain-language explanation only. No citations in this pass. Mark every factual gap with [GAP].",
    prompt:
      "Draft [CHAPTER] using the 12-step micro framework. Write structure and plain-language explanation only. Insert [GAP] wherever a fact or citation is needed. Do not invent sources.",
  },
  {
    id: "p4",
    title: "Real Paper Linking",
    instruction:
      "Find real papers for each [GAP]. Record title, authors, year, journal. If you cannot find it, the gap stays open.",
    prompt:
      "For each [GAP] in this draft, suggest real papers with title, authors, year, journal and what each supports. If unsure, say 'unverified' instead of guessing.",
  },
  {
    id: "p5",
    title: "Citation Verification",
    instruction:
      "Open every source. Check authors, year, journal and the claim it supports. Delete anything that fails. No fake DOIs, ever.",
    prompt:
      "Build a verification table for these references: reference, what it supports, verified yes/no, and the correction needed. Do not fill in missing metadata.",
  },
  {
    id: "p6",
    title: "Example Generation",
    instruction: "Three examples, one from outside the field. Each must be true and checkable.",
    prompt: "Give three true examples for [CHAPTER], one from outside the field, each with a source to check.",
  },
  {
    id: "p7",
    title: "Story Generation",
    instruction: "One true scene: person, decision, consequence. No invented dialogue or detail.",
    prompt:
      "Write one true case story for [CHAPTER]: setting, decision, consequence. Use only documented facts; mark anything uncertain.",
  },
  {
    id: "p8",
    title: "Diagram Instructions",
    instruction: "Describe each diagram so a reader can redraw it in five steps, and one thing it cannot show.",
    prompt:
      "Design the diagrams for [CHAPTER]. For each: purpose, five drawing steps, and one limitation.",
  },
  {
    id: "p9",
    title: "Final Assembly",
    instruction:
      "Assemble in the 14-part blueprint. Re-check every citation. Count words. Publish only when the citation table is clean.",
    prompt:
      "Assemble [CHAPTER] in the 14-part chapter blueprint. Output a citation table with verification status for every reference, then the final text.",
  },
];

export const timelinePhases: Phase[] = [
  {
    id: "ph1",
    name: "Foundation setup",
    days: 7,
    description: "Framework, templates, source rules and the volume map locked.",
  },
  {
    id: "ph2",
    name: "Writing mega-cycle — 40 volumes",
    days: 680,
    description: "The core run. One volume every 17 days, 70 chapters in Volume 1 first.",
  },
  {
    id: "ph3",
    name: "Subject-book series — 105 books",
    days: 1470,
    description: "Spin each volume into its subject books. Starts during phase 2 and overlaps.",
    overlap: "overlaps phase 2",
  },
  {
    id: "ph4",
    name: "Brand & publishing",
    days: 90,
    description: "Identity, covers, distribution, launch sequence.",
  },
  {
    id: "ph5",
    name: "Monetisation",
    days: null,
    description: "Courses, editions, licensing. Runs after launch, without a fixed end.",
  },
];

export const pipelineBanner =
  "AI writes the structure and the plain-language explanation. You verify every citation. No fake DOIs, ever.";
