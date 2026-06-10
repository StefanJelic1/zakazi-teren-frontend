import { z } from 'zod';

export const termFormSchema = z
  .object({
    hall_id: z.number().min(1, 'Odaberite halu'),

    start_time: z.string().min(1, 'Unesite vreme početka'),

    end_time: z.string().min(1, 'Unesite vreme završetka'),
  })
  .refine(
    (d) => new Date(d.end_time) > new Date(d.start_time),
    {
      message: 'Vreme završetka mora biti posle vremena početka',
      path: ['end_time'],
    }
  );

export type TermFormInput = z.infer<typeof termFormSchema>;