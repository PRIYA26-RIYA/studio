'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a personalized news feed based on user preferences.
 *
 * The flow takes user information (major, clubs, interests) as input and returns a personalized news feed.
 * @file
 * - generatePersonalizedNewsFeed - A function that generates a personalized news feed.
 * - PersonalizedNewsFeedInput - The input type for the generatePersonalizedNewsFeed function.
 * - PersonalizedNewsFeedOutput - The return type for the generatePersonalizedNewsFeed function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedNewsFeedInputSchema = z.object({
  major: z.string().describe('The student\u0027s major.'),
  clubs: z.array(z.string()).describe('The student\u0027s clubs.'),
  interests: z.array(z.string()).describe('The student\u0027s interests.'),
});
export type PersonalizedNewsFeedInput = z.infer<
  typeof PersonalizedNewsFeedInputSchema
>;

const PersonalizedNewsFeedOutputSchema = z.object({
  newsFeed: z
    .array(z.string())
    .describe('A personalized news feed based on the student\u0027s preferences.'),
});
export type PersonalizedNewsFeedOutput = z.infer<
  typeof PersonalizedNewsFeedOutputSchema
>;

export async function generatePersonalizedNewsFeed(
  input: PersonalizedNewsFeedInput
): Promise<PersonalizedNewsFeedOutput> {
  return personalizedNewsFeedFlow(input);
}

const personalizedNewsFeedPrompt = ai.definePrompt({
  name: 'personalizedNewsFeedPrompt',
  input: {schema: PersonalizedNewsFeedInputSchema},
  output: {schema: PersonalizedNewsFeedOutputSchema},
  prompt: `You are a campus news curator. Generate a personalized news feed for a student based on their major, clubs, and interests.

  Major: {{{major}}}
  Clubs: {{#each clubs}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Interests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  News Feed:
  `,
});

const personalizedNewsFeedFlow = ai.defineFlow(
  {
    name: 'personalizedNewsFeedFlow',
    inputSchema: PersonalizedNewsFeedInputSchema,
    outputSchema: PersonalizedNewsFeedOutputSchema,
  },
  async input => {
    const {output} = await personalizedNewsFeedPrompt(input);
    return output!;
  }
);
