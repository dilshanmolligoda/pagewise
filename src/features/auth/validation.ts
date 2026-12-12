/**
 * Zod schemas: loginSchema (username, password) and registerSchema
 * (firstName, lastName, username, email, password, confirmPassword with .refine match).
 * Export the inferred types: LoginFormValues, RegisterFormValues.
 * 
 */
import { z } from 'zod';

export const loginSchema = z.object({
    username: z.string().trim().min(1, 'Username is required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z
    .object({
        firstName: z.string().trim().min(1, 'First name is required'),
        lastName: z.string().trim().min(1, 'Last name is required'),
        username: z.string().trim().min(3, 'Username must be at least 3 characters'),
        email: z.email('Enter a valid email'),
        password: z.string().min(6, 'Password must be at least 6 characters'),
        confirmPassword: z.string().min(1, 'Confirm your password'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;