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
