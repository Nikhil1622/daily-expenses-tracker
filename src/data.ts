import { Expense, Income, Budget, Category, UserProfile, DEFAULT_CATEGORIES } from './types';

// Let's seed initial data configured around July 2026 to match the user's active context.
export const SEED_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    title: 'Whole Foods Grocery',
    amount: 145.50,
    category: 'Food',
    date: '2026-07-08', // Today
    paymentMethod: 'Credit Card',
    note: 'Weekly organic groceries and fresh produce',
    createdAt: '2026-07-08T10:30:00.000Z',
    updatedAt: '2026-07-08T10:30:00.000Z'
  },
  {
    id: 'exp-2',
    title: 'Chevron Fuel',
    amount: 45.00,
    category: 'Fuel',
    date: '2026-07-08', // Today
    paymentMethod: 'Debit Card',
    note: 'Filled up commuter car',
    createdAt: '2026-07-08T08:15:00.000Z',
    updatedAt: '2026-07-08T08:15:00.000Z'
  },
  {
    id: 'exp-3',
    title: 'Starbucks Coffee',
    amount: 12.80,
    category: 'Food',
    date: '2026-07-07', // Yesterday
    paymentMethod: 'UPI',
    note: 'Coffee and croissants with Sarah',
    createdAt: '2026-07-07T15:30:00.000Z',
    updatedAt: '2026-07-07T15:30:00.000Z'
  },
  {
    id: 'exp-4',
    title: 'Electric Bill',
    amount: 185.00,
    category: 'Bills',
    date: '2026-07-05', // This week
    paymentMethod: 'Bank Transfer',
    note: 'Summer air conditioning costs',
    createdAt: '2026-07-05T09:00:00.000Z',
    updatedAt: '2026-07-05T09:00:00.000Z'
  },
  {
    id: 'exp-5',
    title: 'Target Shopping',
    amount: 98.20,
    category: 'Shopping',
    date: '2026-07-04', // This week
    paymentMethod: 'Credit Card',
    note: 'Home essentials and decor',
    createdAt: '2026-07-04T14:20:00.000Z',
    updatedAt: '2026-07-04T14:20:00.000Z'
  },
  {
    id: 'exp-6',
    title: 'Netflix Subscription',
    amount: 22.99,
    category: 'Entertainment',
    date: '2026-07-01', // This month
    paymentMethod: 'Credit Card',
    note: 'Premium UHD Plan (Recurring)',
    createdAt: '2026-07-01T04:00:00.000Z',
    updatedAt: '2026-07-01T04:00:00.000Z',
    isRecurring: true,
    recurringInterval: 'Monthly'
  },
  {
    id: 'exp-7',
    title: 'Gas Utility Bill',
    amount: 60.00,
    category: 'Bills',
    date: '2026-06-28', // Last month
    paymentMethod: 'Bank Transfer',
    note: 'June heating utility',
    createdAt: '2026-06-28T11:00:00.000Z',
    updatedAt: '2026-06-28T11:00:00.000Z'
  },
  {
    id: 'exp-8',
    title: 'Nike Air Max',
    amount: 150.00,
    category: 'Shopping',
    date: '2026-06-20', // Last month
    paymentMethod: 'Credit Card',
    note: 'Running shoes discount sale',
    createdAt: '2026-06-20T17:15:00.000Z',
    updatedAt: '2026-06-20T17:15:00.000Z'
  },
  {
    id: 'exp-9',
    title: 'Udemy React Flutter Course',
    amount: 15.99,
    category: 'Education',
    date: '2026-06-15', // Last month
    paymentMethod: 'Wallet',
    note: 'Clean Architecture in Flutter learning guide',
    createdAt: '2026-06-15T12:00:00.000Z',
    updatedAt: '2026-06-15T12:00:00.000Z'
  },
  {
    id: 'exp-10',
    title: 'S&P 500 Index ETF',
    amount: 500.00,
    category: 'Investment',
    date: '2026-07-01', // Monthly investment
    paymentMethod: 'Bank Transfer',
    note: 'Monthly dollar cost averaging',
    createdAt: '2026-07-01T09:30:00.000Z',
    updatedAt: '2026-07-01T09:30:00.000Z',
    isRecurring: true,
    recurringInterval: 'Monthly'
  },
  {
    id: 'exp-11',
    title: 'Co-Working Desk Rent',
    amount: 250.00,
    category: 'Bills',
    date: '2026-07-02',
    paymentMethod: 'Credit Card',
    note: 'Hot desk membership',
    createdAt: '2026-07-02T10:00:00.000Z',
    updatedAt: '2026-07-02T10:00:00.000Z',
    isRecurring: true,
    recurringInterval: 'Monthly'
  },
  {
    id: 'exp-12',
    title: 'Subway Sandwich',
    amount: 14.50,
    category: 'Food',
    date: '2026-07-03',
    paymentMethod: 'Cash',
    note: 'Quick office lunch',
    createdAt: '2026-07-03T13:00:00.000Z',
    updatedAt: '2026-07-03T13:00:00.000Z'
  }
];

export const SEED_INCOMES: Income[] = [
  {
    id: 'inc-1',
    title: 'Monthly Salary TechCorp',
    amount: 4500.00,
    category: 'Salary',
    date: '2026-07-01',
    note: 'Full-time software engineering remuneration',
    createdAt: '2026-07-01T08:00:00.000Z'
  },
  {
    id: 'inc-2',
    title: 'Freelance Mobile Design',
    amount: 850.00,
    category: 'Investment',
    date: '2026-07-05',
    note: 'Milestone payment for client landing app',
    createdAt: '2026-07-05T18:30:00.000Z'
  },
  {
    id: 'inc-3',
    title: 'Dividend Payout',
    amount: 120.00,
    category: 'Investment',
    date: '2026-06-25',
    note: 'Quarterly dividend from portfolio holding',
    createdAt: '2026-06-25T11:00:00.000Z'
  }
];

export const SEED_BUDGETS: Budget[] = [
  {
    id: 'bud-1',
    month: '2026-07', // July 2026
    limit: 1500.00,
    spent: 1254.49, // Calculated automatically
    remaining: 245.51
  },
  {
    id: 'bud-2',
    month: '2026-06', // June 2026
    limit: 1200.00,
    spent: 225.99,
    remaining: 974.01
  }
];

export const SEED_PROFILE: UserProfile = {
  uid: 'user-789',
  name: 'Nikhil Goud',
  email: 'nikhilgoud424@gmail.com',
  photo: '👨‍💻', // Code representing developer avatar
  currency: '$',
  createdAt: '2026-01-15T09:00:00.000Z',
  theme: 'dark',
  language: 'English',
  notificationSettings: {
    dailyReminders: true,
    weeklyReminders: true,
    monthlyReminders: false,
    budgetThresholds: true
  }
};

// Local storage management class
export class LocalExpenseDatabase {
  static getExpenses(): Expense[] {
    const data = localStorage.getItem('m3_tracker_expenses');
    if (!data) {
      localStorage.setItem('m3_tracker_expenses', JSON.stringify(SEED_EXPENSES));
      return SEED_EXPENSES;
    }
    return JSON.parse(data);
  }

  static saveExpenses(expenses: Expense[]) {
    localStorage.setItem('m3_tracker_expenses', JSON.stringify(expenses));
  }

  static getIncomes(): Income[] {
    const data = localStorage.getItem('m3_tracker_incomes');
    if (!data) {
      localStorage.setItem('m3_tracker_incomes', JSON.stringify(SEED_INCOMES));
      return SEED_INCOMES;
    }
    return JSON.parse(data);
  }

  static saveIncomes(incomes: Income[]) {
    localStorage.setItem('m3_tracker_incomes', JSON.stringify(incomes));
  }

  static getBudgets(): Budget[] {
    const data = localStorage.getItem('m3_tracker_budgets');
    if (!data) {
      localStorage.setItem('m3_tracker_budgets', JSON.stringify(SEED_BUDGETS));
      return SEED_BUDGETS;
    }
    return JSON.parse(data);
  }

  static saveBudgets(budgets: Budget[]) {
    localStorage.setItem('m3_tracker_budgets', JSON.stringify(budgets));
  }

  static getCategories(): Category[] {
    const data = localStorage.getItem('m3_tracker_categories');
    if (!data) {
      localStorage.setItem('m3_tracker_categories', JSON.stringify(DEFAULT_CATEGORIES));
      return DEFAULT_CATEGORIES;
    }
    return JSON.parse(data);
  }

  static saveCategories(categories: Category[]) {
    localStorage.setItem('m3_tracker_categories', JSON.stringify(categories));
  }

  static getProfile(): UserProfile {
    const data = localStorage.getItem('m3_tracker_profile');
    if (!data) {
      localStorage.setItem('m3_tracker_profile', JSON.stringify(SEED_PROFILE));
      return SEED_PROFILE;
    }
    return JSON.parse(data);
  }

  static saveProfile(profile: UserProfile) {
    localStorage.setItem('m3_tracker_profile', JSON.stringify(profile));
  }

  // Caching mechanism for simulation of Firestore Sync queue
  static getSyncQueue(): { id: string; type: 'expense' | 'income' | 'budget'; action: 'add' | 'edit' | 'delete'; item: any }[] {
    const data = localStorage.getItem('m3_tracker_sync_queue');
    return data ? JSON.parse(data) : [];
  }

  static saveSyncQueue(queue: any[]) {
    localStorage.setItem('m3_tracker_sync_queue', JSON.stringify(queue));
  }

  static addToSyncQueue(item: any, type: 'expense' | 'income' | 'budget', action: 'add' | 'edit' | 'delete') {
    const queue = this.getSyncQueue();
    queue.push({
      id: Math.random().toString(36).substr(2, 9),
      type,
      action,
      item
    });
    this.saveSyncQueue(queue);
  }
}
