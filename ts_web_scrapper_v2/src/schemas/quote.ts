import { z } from 'zod';

// Zod Schema for validating the structure of a quote object
// This defines what a "quote" should look like in your app
export const QuoteSchema = z.object({
  text: z.string().min(1), // The quote text must be a non-empty string
  author: z.string().min(1), // The author must be a non-empty string
  tags: z.array(z.string()), // Tags must be an array of strings
});

// This creates a TypeScript type called Quote based on the schema above
// So you can use the Quote type in your code and always have the right structure
export type Quote = z.infer<typeof QuoteSchema>;