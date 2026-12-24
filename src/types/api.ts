export type Persona = {
  vibeTags: string[];
  communicationStyle: string | null;
  focusArea: string | null;
  personaId: string | null;
  matchOrPractice: string | null;
};

export type MeResponse = {
  user: {
    email: string | null;
    avatarUrl: string | null;
    datingApps: string[];
    subscriptionTier: 'free' | 'premium' | 'elite';
  };
  persona: Persona | null;
  creditBalance: {
    analyzeCreditsRemaining: number;
    learningCreditsRemaining: number;
    dailyResetAt: string;
  } | null;
};

export type Thread = {
  id: string;
  matchLabel: string;
  status: 'active' | 'archived' | 'gone_cold';
  whoOpened: 'her' | 'him' | null;
  lastActivityAt: string;
  createdAt: string;
  preview: string;
  lastMessageSender?: 'user' | 'match' | null;
  hasUserMessage?: boolean;
};

export type ThreadListResponse = {
  threads: Thread[];
};

export type Message = {
  id: string;
  sender: 'user' | 'match' | 'coach_annotation' | 'coach_system';
  content: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
};

export type ThreadDetailResponse = {
  thread: Thread;
  messages: Message[];
};

export type CreateThreadResponse = {
  thread: Thread;
};


