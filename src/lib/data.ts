
import { BrainCircuit, Briefcase, HeartHandshake, Smile, Users } from "lucide-react";
import type { Resource, ForumChannel, ForumPost, ForumComment, ScreeningQuestion, Doctor, Volunteer, Badge } from './definitions';

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Guided Meditation for Stress Relief',
    type: 'audio',
    description: 'A 10-minute guided audio to help you relax and de-stress.',
    imageUrl: 'https://picsum.photos/seed/res1/400/300',
    imageHint: 'meditation nature',
    url: '#',
  },
  {
    id: '2',
    title: 'Understanding Anxiety',
    type: 'video',
    description: 'An animated video explaining what anxiety is and how it affects you.',
    imageUrl: 'https://picsum.photos/seed/res2/400/300',
    imageHint: 'abstract illustration',
    url: '#',
  },
  {
    id: '3',
    title: 'Beginner\'s Guide to Mindfulness',
    type: 'guide',
    description: 'A step-by-step guide to practicing mindfulness in your daily life.',
    imageUrl: 'https://picsum.photos/seed/res3/400/300',
    imageHint: 'zen stones',
    url: '#',
  },
  {
    id: '4',
    title: 'Deep Breathing Exercises',
    type: 'audio',
    description: 'Follow along with these simple breathing exercises to calm your mind.',
    imageUrl: 'https://picsum.photos/seed/res4/400/300',
    imageHint: 'calm water',
    url: '#',
  },
  {
    id: '5',
    title: 'Coping with Exam Pressure',
    type: 'video',
    description: 'Tips and strategies for managing stress during exam season.',
    imageUrl: 'https://picsum.photos/seed/res5/400/300',
    imageHint: 'student studying',
    url: '#',
  },
  {
    id: '6',
    title: 'Journaling for Mental Clarity',
    type: 'guide',
    description: 'Learn how journaling can help organize your thoughts and feelings.',
    imageUrl: 'https://picsum.photos/seed/res6/400/300',
    imageHint: 'journal pen',
    url: '#',
  },
];

export const forumChannels: ForumChannel[] = [
  { id: 'general-stress', name: 'General & Stress', description: 'Discuss everyday stress and coping mechanisms.', icon: Smile },
  { id: 'career-anxiety', name: 'Career Anxiety', description: 'Share concerns about future, jobs, and studies.', icon: Briefcase },
  { id: 'relationships', name: 'Relationships', description: 'Talk about friends, family, and romantic relationships.', icon: HeartHandshake },
  { id: 'academic-pressure', name: 'Academic Pressure', description: 'A space to discuss exams, grades, and study-related stress.', icon: BrainCircuit },
  { id: 'peer-support', name: 'Peer Support', description: 'Connect with peers and share your experiences in a supportive community.', icon: Users },
];

export const forumPosts: ForumPost[] = [
  {
    id: '1',
    channelId: 'general-stress',
    title: 'Feeling overwhelmed with everything lately',
    content: 'It feels like there\'s a pile of things to do and I don\'t know where to start. College, personal life, everything is just... a lot. How do you guys manage when you feel this way?',
    author: { name: 'Anonymous', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    createdAt: '2 days ago',
    replyCount: 5,
  },
  {
    id: '2',
    channelId: 'career-anxiety',
    title: 'Worried about internships and placements',
    content: 'The placement season is starting and I feel so underprepared. Everyone else seems to have it figured out. Any advice for someone who is completely lost?',
    author: { name: 'Priya S.', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705e' },
    createdAt: '5 days ago',
    replyCount: 12,
  },
  {
    id: '3',
    channelId: 'relationships',
    title: 'How to deal with homesickness?',
    content: 'I moved to a new city for college and I\'m feeling really homesick, especially in the evenings. It\'s making it hard to focus on my studies. What helps?',
    author: { name: 'Anonymous', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026706f' },
    createdAt: '1 day ago',
    replyCount: 8,
  },
  {
    id: '4',
    channelId: 'academic-pressure',
    title: 'Failed a midterm and feeling like a failure',
    content: 'I got my midterm results and I failed one of the core subjects. I studied hard but it wasn\'t enough. I feel so demotivated. Has anyone bounced back from this?',
    author: { name: 'Rohan M.', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026707g' },
    createdAt: '1 week ago',
    replyCount: 15,
  },
];

export const forumComments: ForumComment[] = [
  { id: '1', postId: '1', author: { name: 'Sameer K.', avatarUrl: 'https://i.pravatar.cc/150?u=c042581f4e29026704d' }, content: 'I totally get that feeling. Making a small to-do list for just the next day helps me. Don\'t think about the whole week.', createdAt: '2 days ago' },
  { id: '2', postId: '1', author: { name: 'Anonymous', avatarUrl: 'https://i.pravatar.cc/150?u=d042581f4e29026704d' }, content: 'Taking a 30-minute walk without my phone always helps clear my head.', createdAt: '1 day ago' },
  { id: '3', postId: '2', author: { name: 'Anjali P.', avatarUrl: 'https://i.pravatar.cc/150?u=e042581f4e29026704d' }, content: 'The college career cell has counselors who can help with your resume. Maybe start there? Small steps!', createdAt: '4 days ago' },
];

const screeningOptions = [
  { text: 'Not at all', value: 0 },
  { text: 'Several days', value: 1 },
  { text: 'More than half the days', value: 2 },
  { text: 'Nearly every day', value: 3 },
];

export const phq9Questions: ScreeningQuestion[] = [
  { question: 'Little interest or pleasure in doing things', options: screeningOptions },
  { question: 'Feeling down, depressed, or hopeless', options: screeningOptions },
  { question: 'Trouble falling or staying asleep, or sleeping too much', options: screeningOptions },
  { question: 'Feeling tired or having little energy', options: screeningOptions },
  { question: 'Poor appetite or overeating', options: screeningOptions },
  { question: 'Feeling bad about yourself — or that you are a failure or have let yourself or your family down', options: screeningOptions },
  { question: 'Trouble concentrating on things, such as reading the newspaper or watching television', options: screeningOptions },
  { question: 'Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual', options: screeningOptions },
  { question: 'Thoughts that you would be better off dead or of hurting yourself in some way', options: screeningOptions },
];

export const gad7Questions: ScreeningQuestion[] = [
  { question: 'Feeling nervous, anxious, or on edge', options: screeningOptions },
  { question: 'Not being able to stop or control worrying', options: screeningOptions },
  { question: 'Worrying too much about different things', options: screeningOptions },
  { question: 'Trouble relaxing', options: screeningOptions },
  { question: 'Being so restless that it is hard to sit still', options: screeningOptions },
  { question: 'Becoming easily annoyed or irritable', options: screeningOptions },
  { question: 'Feeling afraid, as if something awful might happen', options: screeningOptions },
];

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Priya Sharma',
    avatarUrl: 'https://i.pravatar.cc/150?u=doc1-mature-woman',
    rating: 4.8,
    experience: 8,
    counselingType: 'Student Counseling',
    specializations: ['Anxiety', 'Depression'],
    languages: ['English', 'Hindi', 'Punjabi'],
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    communicationMethods: ['Video', 'Phone', 'Chat'],
  },
  {
    id: '2',
    name: 'Dr. Rajesh Kumar',
    avatarUrl: 'https://i.pravatar.cc/150?u=doc2',
    rating: 4.9,
    experience: 12,
    counselingType: 'Career Counseling',
    specializations: ['Stress Management', 'Relationship Issues'],
    languages: ['English', 'Hindi', 'Bengali'],
    availability: ['Mon', 'Wed', 'Fri', 'Sat'],
    communicationMethods: ['Video', 'Phone'],
  },
  {
    id: '3',
    name: 'Dr. Meera Patel',
    avatarUrl: 'https://i.pravatar.cc/150?u=doc3',
    rating: 4.7,
    experience: 10,
    counselingType: 'Trauma Therapy',
    specializations: ['PTSD', 'Mindfulness'],
    languages: ['English', 'Hindi', 'Gujarati'],
    availability: ['Tue', 'Thu', 'Fri', 'Sat', 'Sun'],
    communicationMethods: ['Video', 'Chat'],
  },
];

export const volunteers: Volunteer[] = [
  {
    id: '1',
    name: 'Aisha Khan',
    avatarUrl: 'https://i.pravatar.cc/150?u=vol1',
    description: 'A 4th-year psychology student passionate about peer support.',
    specializations: ['Active Listening', 'Stress Management', 'Time Management'],
    languages: ['English', 'Hindi'],
  },
  {
    id: '2',
    name: 'Ben Carter',
    avatarUrl: 'https://i.pravatar.cc/150?u=vol2',
    description: 'A recent graduate who is trained in crisis intervention.',
    specializations: ['Crisis Support', 'Anxiety Coping', 'Empathy'],
    languages: ['English'],
  },
  {
    id: '3',
    name: 'Chirag Rao',
    avatarUrl: 'https://i.pravatar.cc/150?u=vol3',
    description: 'A Ph.D. candidate studying educational psychology.',
    specializations: ['Academic Pressure', 'Goal Setting', 'Motivation'],
    languages: ['English', 'Hindi', 'Kannada'],
  },
];


export const allBadges: Badge[] = [
    {
        id: 'first-check-in',
        name: 'First Step',
        description: 'You made your first check-in!',
        condition: ({ entryCount }) => entryCount === 1,
    },
    {
        id: '3-day-streak',
        name: 'Consistent Mind',
        description: 'You\'ve checked in for 3 days in a row!',
        condition: ({ streak }) => streak === 3,
    },
    {
        id: '7-day-streak',
        name: 'Mindful Week',
        description: 'You\'ve checked in for 7 days in a row!',
        condition: ({ streak }) => streak === 7,
    },
    {
        id: '100-points',
        name: 'Point Collector',
        description: 'You\'ve earned your first 100 points!',
        condition: ({ points }) => points >= 100,
    },
];
