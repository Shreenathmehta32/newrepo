// 'use server';

/**
 * @fileOverview AI-powered summarization of forum posts for moderators.
 *
 * - summarizeForumPosts - A function that summarizes forum posts.
 * - SummarizeForumPostsInput - The input type for the summarizeForumPosts function.
 * - SummarizeForumPostsOutput - The return type for the summarizeForumPosts function.
 */

'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeForumPostsInputSchema = z.object({
  forumPosts: z
    .string()
    .describe('The content of the forum posts to summarize.'),
});
export type SummarizeForumPostsInput = z.infer<typeof SummarizeForumPostsInputSchema>;

const SummarizeForumPostsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the main points in the forum posts.'),
  urgentIssues: z
    .string()
    .describe(
      'A list of any urgent issues identified in the forum posts that need escalation.'
    )
    .optional(),
});
export type SummarizeForumPostsOutput = z.infer<typeof SummarizeForumPostsOutputSchema>;

export async function summarizeForumPosts(
  input: SummarizeForumPostsInput
): Promise<SummarizeForumPostsOutput> {
  return summarizeForumPostsFlow(input);
}

const summarizeForumPostsPrompt = ai.definePrompt({
  name: 'summarizeForumPostsPrompt',
  input: { schema: SummarizeForumPostsInputSchema },
  output: { schema: SummarizeForumPostsOutputSchema },
  prompt: `You are an AI assistant helping moderators of a peer support forum.

  Your task is to summarize the provided forum posts and identify any urgent issues that need escalation.

  Forum Posts:
  {{forumPosts}}

  Summary:
  A concise summary of the main points in the forum posts.

  Urgent Issues:
  A list of any urgent issues identified in the forum posts that need escalation. If there are no urgent issues, state that explicitly.
  `,
});

const summarizeForumPostsFlow = ai.defineFlow(
  {
    name: 'summarizeForumPostsFlow',
    inputSchema: SummarizeForumPostsInputSchema,
    outputSchema: SummarizeForumPostsOutputSchema,
  },
  async input => {
    const { output } = await summarizeForumPostsPrompt(input);
    return output!;
  }
);
