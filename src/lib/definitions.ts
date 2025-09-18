
import { z } from "zod";
export type Resource = {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'guide';
  description: string;
  imageUrl: string;
  imageHint: string;
  url: string;
};

export type ForumChannel = {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type ForumPost = {
  id: string;
  channelId: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  createdAt: string;
  replyCount: number;
};

export type ForumComment = {
  id: string;
  postId: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  content: string;
  createdAt: string;
};

export type ScreeningQuestion = {
  question: string;
  options: { text: string; value: number }[];
};

export type Doctor = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  experience: number;
  counselingType: string;
  specializations: string[];
  languages: string[];
  availability: string[];
  communicationMethods: ('Video' | 'Phone' | 'Chat')[];
};

export type Volunteer = {
  id: string;
  name: string;
  avatarUrl: string;
  description: string;
  specializations: string[];
  languages: string[];
};

export const LocalizedResourcesInputSchema = z.object({
  region: z
    .string()
    .describe('The region or locality of the student (e.g., "rural Bihar", "semi-urban Punjab").'),
  language: z
    .string()
    .describe('The preferred language of the student (e.g., "Hindi", "Punjabi").'),
  query: z.string().describe('The user query or request for resources.'),
});
export type LocalizedResourcesInput = z.infer<typeof LocalizedResourcesInputSchema>;

export type DiaryEntry = {
    id: string;
    studentId: string;
    date: string;
    time: string;
    content: string;
    mood?: string;
};

export const DiaryEntrySchema = z.object({
    studentId: z.string(),
    content: z.string().min(1, 'Content cannot be empty.'),
    mood: z.string().min(1, 'Please select a mood.'),
});


// Chatbot Schemas
export const ChatbotInputSchema = z.object({
  message: z.string(),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional(),
  region: z.string().optional(),
  language: z.string().optional(),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

export const ChatbotOutputSchema = z.object({
  response: z.string(),
});
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

export type Badge = {
  id: string;
  name: string;
  description: string;
  condition: (data: { streak: number, points: number, entryCount: number }) => boolean;
}

export type UserProfile = {
    id: string;
    streak: number;
    points: number;
    badges: string[];
    lastCheckIn: Date | null;
    entryCount: number;
}
