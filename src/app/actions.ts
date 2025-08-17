'use server';

import {
  generateDentalTips,
  type GenerateDentalTipsInput,
  type GenerateDentalTipsOutput,
} from '@/ai/flows/generate-dental-tips';

interface ActionResult {
  success: boolean;
  data?: GenerateDentalTipsOutput;
  error?: string;
}

export async function getDentalTips(input: GenerateDentalTipsInput): Promise<ActionResult> {
  try {
    const output = await generateDentalTips(input);
    return { success: true, data: output };
  } catch (error) {
    console.error('Error generating dental tips:', error);
    return { success: false, error: 'An unexpected error occurred. Please try again later.' };
  }
}
