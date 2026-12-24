export type PracticeTurnResponse = {
  herReply: string;
  coachFeedback: string;
};

export type PracticeMessage = {
  sender: 'user' | 'match';
  content: string;
};

export type QuizScenario = {
  id: string;
  herMessage: string;
  options: { id: string; text: string }[];
};

export type QuizAnswerResponse = {
  correct: boolean;
  correctOptionId: string;
  explanation: string;
};

export type CoachAnswerResponse = {
  answer: string;
};

export type ProfileInsight = {
  id: string;
  category: string;
  title: string;
  body: string | null;
  isLocked: boolean;
};

