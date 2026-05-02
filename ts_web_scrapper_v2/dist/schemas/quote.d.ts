import { z } from 'zod';
export declare const QuoteSchema: z.ZodObject<{
    text: z.ZodString;
    author: z.ZodString;
    tags: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type Quote = z.infer<typeof QuoteSchema>;
//# sourceMappingURL=quote.d.ts.map