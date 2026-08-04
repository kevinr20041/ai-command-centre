export interface PipelineStageDef {
  key: string;
  label: string;
  order: number;
}

export const YOUTUBE_PIPELINE_STAGES: PipelineStageDef[] = [
  { key: "idea", label: "Idea", order: 0 },
  { key: "research", label: "Research", order: 1 },
  { key: "script", label: "Script", order: 2 },
  { key: "voice", label: "Voice", order: 3 },
  { key: "editing", label: "Editing", order: 4 },
  { key: "thumbnail", label: "Thumbnail", order: 5 },
  { key: "seo", label: "SEO", order: 6 },
  { key: "upload", label: "Upload", order: 7 },
  { key: "analytics", label: "Analytics", order: 8 },
  { key: "improvement", label: "Improvement", order: 9 },
];
