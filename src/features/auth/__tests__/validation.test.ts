import { loginSchema, registerSchema } from '@/features/auth/validation';

describe('auth validation (Zod)', () => {
  it('accepts a valid username and password', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: 'emilyspass',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an empty username with a clear message', () => {
    const result = loginSchema.safeParse({
      username: '',
      password: 'emilyspass',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toMatch(/username/i);
    }
  });

  it('rejects a password shorter than the minimum', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: '123',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toMatch(/at least 6/i);
    }
  });

  it('rejects a registration where passwords do not match', () => {
    const result = registerSchema.safeParse({
      firstName: 'Emily',
      lastName: 'Johnson',
      username: 'emilys',
      email: 'emily@example.com',
      password: 'emilyspass',
      confirmPassword: 'different',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.message.includes('match'))).toBe(true);
    }
  });
});
