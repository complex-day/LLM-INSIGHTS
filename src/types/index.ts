export type UserType = 'student' | 'developer' | 'general';

export type Category = 'news' | 'prompt' | 'usecase' | 'token' | 'tool';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'all';

export type NavTab = 'today' | 'archive' | 'bookmarks' | 'profile' | 'landing';

export interface User {
  id: string;
  name: string;
  email: string;
  userType: UserType;
  interests: string[];
  avatarUrl: string;
  streakDays: number;
  lastStreakDate: string;
  emailNotifications: boolean;
  deliveryTime: string;
  createdAt: string;
  hasCompletedOnboarding: boolean;
}

export interface Insight {
  id: string;
  title: string;
  slug: string;
  category: Category;
  categoryLabel?: string;
  difficulty: Difficulty;
  difficultyLabel?: string;
  readTime: string; // e.g. "4 min read"
  summary: string;
  problem: string;
  solution: string;
  beforeCode?: string;
  beforeCodeLabel?: string;
  afterCode?: string;
  afterCodeLabel?: string;
  systemPromptSnippet?: string;
  userPromptSnippet?: string;
  assistantPromptSnippet?: string;
  tryItChecklist: string[];
  tags: string[];
  targetAudience: UserType[];
  publishedDate: string;
  author: string;
  readCount: number;
  bookmarkCount: number;
  viewsCount?: number;
  image?: string;
  isRead?: boolean;
  isBookmarked?: boolean;
  featuredSize?: 'normal' | 'large' | 'wide';
}

export interface UserStats {
  streakDays: number;
  totalInsightsRead: number;
  totalBookmarks: number;
  rank: string; // e.g. "Top 15%"
  contentBreakdown: {
    prompts: number;
    tokens: number;
    news: number;
    useCases: number;
    tools: number;
  };
}

export interface ReadingHistoryItem {
  insightId: string;
  readAt: string;
  insight: Insight;
}
