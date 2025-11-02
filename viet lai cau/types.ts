
export interface GrammarRule {
  title: string;
  structure: string;
  example: string;
}

export interface Exercise {
  id: number;
  originalSentence: string;
  prompt: string;
  correctAnswers: string[];
}

export interface UserAnswers {
  [key: number]: string;
}
