export type GroupId = "A" | "B" | "C" | "D" | "E" | "F";

export type VolumeOverview = { en: string; hi: string };

export type VolumePart = { title: string; chapters: string[] };

export type VolumeSeed = {
  number: number;
  title: string;
  group: GroupId;
  blurb: string;
  parts?: VolumePart[];
  chapters: string[];
};
