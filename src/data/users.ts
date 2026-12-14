import { env } from '../config/env';

export type DemoUser = { email: string; password: string; fullName: string };

export const users = {
  customer: { ...env.customer, fullName: 'Jane Doe' },
  admin: {
    email: process.env.ADMIN_EMAIL ?? 'admin@practicesoftwaretesting.com',
    password: process.env.ADMIN_PASSWORD ?? 'welcome01',
    fullName: 'John Doe',
  },
} satisfies Record<string, DemoUser>;

export const authFile = {
  customer: 'playwright/.auth/customer.json',
  admin: 'playwright/.auth/admin.json',
} as const;
