import { z } from 'zod';

export const pageFormSchema = z.object({
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  is_published: z.boolean(),

  sort_order: z.coerce.number(),
});

export type PageFormInput = z.infer<typeof pageFormSchema>;