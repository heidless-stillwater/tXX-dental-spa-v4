'use server';

/**
 * @fileOverview AI-powered dental tip generator.
 *
 * - generateDentalTips - A function that generates dental care tips.
 * - GenerateDentalTipsInput - The input type for the generateDentalTips function.
 * - GenerateDentalTipsOutput - The return type for the generateDentalTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDentalTipsInputSchema = z.object({
  topic: z
    .string()
    .describe('The specific dental care topic for generating pro tips.'),
  tone: z
    .string()
    .optional()
    .default('friendly')
    .describe('The tone of the generated tips (e.g., friendly, professional).'),
});
export type GenerateDentalTipsInput = z.infer<typeof GenerateDentalTipsInputSchema>;

const GenerateDentalTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('A list of AI-generated dental care tips.'),
});
export type GenerateDentalTipsOutput = z.infer<typeof GenerateDentalTipsOutputSchema>;

export async function generateDentalTips(input: GenerateDentalTipsInput): Promise<GenerateDentalTipsOutput> {
  return generateDentalTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDentalTipsPrompt',
  input: {schema: GenerateDentalTipsInputSchema},
  output: {schema: GenerateDentalTipsOutputSchema},
  prompt: `You are a helpful AI assistant providing expert dental care tips.

  Generate a list of pro tips related to the following topic, using a {{{tone}}} tone:
  {{{topic}}}

  Tips:`,
});

const generateDentalTipsFlow = ai.defineFlow(
  {
    name: 'generateDentalTipsFlow',
    inputSchema: GenerateDentalTipsInputSchema,
    outputSchema: GenerateDentalTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
