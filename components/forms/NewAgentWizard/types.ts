export interface WizardData {
  type: string;
  name: string;
  purpose: string;
  description: string;
  mission: string;
  personality: string;
  skills: string;
  instructions: string;
  goals: string;
  rules: string;
  limitations: string;
  knowledgeBase: string;
}

export const EMPTY_WIZARD_DATA: WizardData = {
  type: "",
  name: "",
  purpose: "",
  description: "",
  mission: "",
  personality: "",
  skills: "",
  instructions: "",
  goals: "",
  rules: "",
  limitations: "",
  knowledgeBase: "",
};

export const linesToArray = (value: string): string[] =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
