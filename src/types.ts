export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  paymentMethod: 'Cash' | 'UPI' | 'Credit Card' | 'Debit Card' | 'Bank Transfer' | 'Wallet';
  note: string;
  createdAt: string;
  updatedAt: string;
  isRecurring?: boolean;
  recurringInterval?: 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';
}

export interface Income {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  note: string;
  createdAt: string;
}

export interface Budget {
  id: string;
  month: string; // YYYY-MM
  limit: number;
  spent: number;
  remaining: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name matching
  color: string; // Hex color
  isCustom?: boolean;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photo: string; // URL or emoji-avatar identifier
  currency: string; // '$', '₹', '€', '£', '¥'
  createdAt: string;
  theme: 'light' | 'dark' | 'system';
  language: 'English' | 'Spanish' | 'Hindi' | 'German';
  notificationSettings: {
    dailyReminders: boolean;
    weeklyReminders: boolean;
    monthlyReminders: boolean;
    budgetThresholds: boolean;
  };
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Food', icon: 'Utensils', color: '#EF4444' }, // Red
  { id: 'cat-2', name: 'Shopping', icon: 'ShoppingBag', color: '#EC4899' }, // Pink
  { id: 'cat-3', name: 'Bills', icon: 'Receipt', color: '#F59E0B' }, // Amber
  { id: 'cat-4', name: 'Fuel', icon: 'Fuel', color: '#D97706' }, // Darker Amber
  { id: 'cat-5', name: 'Entertainment', icon: 'Sparkles', color: '#8B5CF6' }, // Violet
  { id: 'cat-6', name: 'Salary', icon: 'Briefcase', color: '#10B981' }, // Emerald
  { id: 'cat-7', name: 'Transport', icon: 'Bus', color: '#3B82F6' }, // Blue
  { id: 'cat-8', name: 'Health', icon: 'HeartPulse', color: '#EF4444' }, // Red-rose
  { id: 'cat-9', name: 'Education', icon: 'GraduationCap', color: '#6366F1' }, // Indigo
  { id: 'cat-10', name: 'Investment', icon: 'TrendingUp', color: '#059669' }, // Dark green
  { id: 'cat-11', name: 'Gift', icon: 'Gift', color: '#F472B6' }, // Pink light
  { id: 'cat-12', name: 'Other', icon: 'Grid', color: '#6B7280' } // Gray
];

export const PAYMENT_METHODS = [
  'Cash',
  'UPI',
  'Credit Card',
  'Debit Card',
  'Bank Transfer',
  'Wallet'
] as const;

export type PaymentMethodType = typeof PAYMENT_METHODS[number];
