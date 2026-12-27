import { z } from "zod";

export const jobOfferSchema = z.object({
  company: z.string().min(1),
  title: z.string().min(1),
  location: z.string().optional(),
  description: z.string().min(50),
  sourceUrl: z.string().url().optional()
});

export type JobOfferInput = z.infer<typeof jobOfferSchema>;
