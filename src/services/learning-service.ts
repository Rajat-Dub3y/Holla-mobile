import { apiRequest } from '@/services/api-client';
import {
  CoachAnswerResponse,
  PracticeMessage,
  PracticeTurnResponse,
  QuizAnswerResponse,
  QuizScenario,
} from '@/types/learning';

export function practiceTurn(
  personaDescription: string,
  conversationSoFar: PracticeMessage[],
  hisNewMessage: string,
) {
  return apiRequest<PracticeTurnResponse>('/api/learning/practice', {
    authenticated: true,
    method: 'POST',
    body: JSON.stringify({
      personaDescription,
      conversationSoFar,
      hisNewMessage,
    }),
  });
}

export function getQuiz() {
  return apiRequest<QuizScenario>('/api/learning/quiz', {
    authenticated: true,
  });
}

export function answerQuiz(scenarioId: string, selectedOptionId: string) {
  return apiRequest<QuizAnswerResponse>('/api/learning/quiz', {
    authenticated: true,
    method: 'POST',
    body: JSON.stringify({ scenarioId, selectedOptionId }),
  });
}

export function askCoach(question: string) {
  return apiRequest<CoachAnswerResponse>('/api/learning/qna', {
    authenticated: true,
    method: 'POST',
    body: JSON.stringify({ question }),
  });
}

