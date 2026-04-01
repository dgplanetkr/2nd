import { SectionKey } from "./sections";

export interface SectionAnswers {
  [questionId: string]: string;
}

export interface SectionResult {
  sectionKey: SectionKey;
  answers: SectionAnswers;
  generatedContent: string;
  isComplete: boolean;
}

export interface BizPlanState {
  currentSectionIndex: number;
  sections: Partial<Record<SectionKey, SectionResult>>;
  isGenerating: boolean;
  projectName?: string;
}
