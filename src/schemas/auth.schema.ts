import { z } from 'zod';

export const registerSchema = z
  .object({
    // Dodat trim() da očistimo unose od slučajnih razmaka
    first_name: z.string().trim().min(1, 'Ime je obavezno').max(50),
    last_name: z.string().trim().min(1, 'Prezime je obavezno').max(50),
    email: z.string().trim().email('Unesite ispravnu email adresu').max(120),
    
    // Telefon ostaje kao string jer ne radimo matematiku sa njim
    phone: z.string().trim().regex(/^\+?[0-9]+$/, 'Telefon može sadržati samo cifre').min(6).max(20),
    
    password: z.string().min(8, 'Lozinka mora imati najmanje 8 karaktera').max(72),
    confirm_password: z.string().min(1, 'Potvrdite lozinku'),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: 'Lozinke se ne poklapaju',
    path: ['confirm_password'],
  });

export const loginSchema = z.object({
  email: z.string().trim().email('Unesite ispravnu email adresu'),
  password: z.string().min(1, 'Lozinka je obavezna'),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;