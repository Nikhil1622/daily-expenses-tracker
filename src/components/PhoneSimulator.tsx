import React, { useState, useEffect } from 'react';
import { 
  Wifi, 
  WifiOff, 
  Battery, 
  User, 
  LogOut, 
  Plus, 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  SlidersHorizontal, 
  Calendar, 
  Trash2, 
  Edit3, 
  Sparkles, 
  CreditCard, 
  PieChart as PieIcon, 
  BarChart4, 
  FileText, 
  X, 
  ArrowLeft,
  Bell,
  CheckCircle,
  HelpCircle,
  FolderMinus,
  Briefcase,
  Utensils,
  ShoppingBag,
  Receipt,
  Fuel as FuelIcon,
  Bus,
  HeartPulse,
  GraduationCap,
  Gift,
  Grid,
  MapPin,
  Languages,
  Palette
} from 'lucide-react';
import { Expense, Income, Budget, Category, UserProfile, PAYMENT_METHODS } from '../types';
import { LocalExpenseDatabase } from '../data';

interface PhoneSimulatorProps {
  onSyncLog: (message: string) => void;
}

// Map category names to lucide icons
export function getCategoryIcon(name: string, size = 16, className = "") {
  switch (name.toLowerCase()) {
    case 'food': return <Utensils size={size} className={className} />;
    case 'shopping': return <ShoppingBag size={size} className={className} />;
    case 'bills': return <Receipt size={size} className={className} />;
    case 'fuel': return <FuelIcon size={size} className={className} />;
    case 'entertainment': return <Sparkles size={size} className={className} />;
    case 'salary': return <Briefcase size={size} className={className} />;
    case 'transport': return <Bus size={size} className={className} />;
    case 'health': return <HeartPulse size={size} className={className} />;
    case 'education': return <GraduationCap size={size} className={className} />;
    case 'investment': return <TrendingUp size={size} className={className} />;
    case 'gift': return <Gift size={size} className={className} />;
    default: return <Grid size={size} className={className} />;
  }
}

export default function PhoneSimulator({ onSyncLog }: PhoneSimulatorProps) {
  // Database States
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [profile, setProfile] = useState<UserProfile>(LocalExpenseDatabase.getProfile());
  
  // Auth simulation
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authEmail, setAuthEmail] = useState('nikhilgoud424@gmail.com');
  const [authPassword, setAuthPassword] = useState('********');
  const [authName, setAuthName] = useState('Nikhil Goud');
  const [authScreen, setAuthScreen] = useState<'login' | 'register' | 'forgot'>('login');

  // Interactive UI configurations
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'budget' | 'reports' | 'profile'>('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const [modalType, setModalType] = useState<'expense' | 'income'>('expense');
  
  // Active inputs for Transaction creation
  const [txTitle, setTxTitle] = useState('');
  const [txAmount, setTxAmount] = useState('');
  const [txCategory, setTxCategory] = useState('Food');
  const [txPayment, setTxPayment] = useState<any>('Credit Card');
  const [txDate, setTxDate] = useState('2026-07-08');
  const [txNote, setTxNote] = useState('');
  const [txIsRecurring, setTxIsRecurring] = useState(false);
  const [txRecurringInterval, setTxRecurringInterval] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Monthly');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilterDate, setSelectedFilterDate] = useState<'Today' | 'Week' | 'Month' | 'Year' | 'Custom'>('Month');
  const [customStart, setCustomStart] = useState('2026-07-01');
  const [customEnd, setCustomEnd] = useState('2026-07-08');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterPayment, setFilterPayment] = useState<string>('All');
  const [filterMinAmount, setFilterMinAmount] = useState('');
  const [filterMaxAmount, setFilterMaxAmount] = useState('');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);

  // Custom Category Add State
  const [customCategoryName, setCustomCategoryName] = useState('');
  const [customCategoryColor, setCustomCategoryColor] = useState('#EC4899');
  const [showCustomCatForm, setShowCustomCatForm] = useState(false);

  // Notification Toast state
  const [activeToast, setActiveToast] = useState<{ message: string; type: 'info' | 'success' | 'warn' } | null>(null);

  // Load persistence layer
  useEffect(() => {
    setExpenses(LocalExpenseDatabase.getExpenses());
    setIncomes(LocalExpenseDatabase.getIncomes());
    setBudgets(LocalExpenseDatabase.getBudgets());
    setCategories(LocalExpenseDatabase.getCategories());
    setProfile(LocalExpenseDatabase.getProfile());
  }, []);

  // Sync state triggers
  const triggerToast = (message: string, type: 'info' | 'success' | 'warn' = 'success') => {
    setActiveToast({ message, type });
    setTimeout(() => {
      setActiveToast(null);
    }, 4000);
  };

  const toggleConnection = () => {
    const nextOnline = !isOnline;
    setIsOnline(nextOnline);
    if (nextOnline) {
      onSyncLog("WiFi Connected. Triggering Firebase local sqlite cache flush...");
      const queue = LocalExpenseDatabase.getSyncQueue();
      if (queue.length > 0) {
        onSyncLog(`Syncing ${queue.length} buffered changes to Cloud Firestore: SUCCESS.`);
        triggerToast(`Auto-synced ${queue.length} items to Firestore!`, 'success');
        LocalExpenseDatabase.saveSyncQueue([]);
      } else {
        triggerToast("Connected. Database synced!", 'info');
      }
    } else {
      onSyncLog("WiFi Disconnected. Entering SQLite Offline Caching Mode.");
      triggerToast("Offline mode active. Data saved locally.", 'warn');
    }
  };

  // Calculations for dynamic dashboard elements (July 2026)
  const currentMonthStr = '2026-07';

  // Compute stats on active lists
  const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const netBalance = totalIncome - totalExpense;

  const todayStr = '2026-07-08';
  const startOfWeekStr = '2026-07-05'; // Sunday

  const todaySpending = expenses
    .filter(e => e.date === todayStr)
    .reduce((sum, e) => sum + e.amount, 0);

  const weeklySpending = expenses
    .filter(e => e.date >= startOfWeekStr && e.date <= todayStr)
    .reduce((sum, e) => sum + e.amount, 0);

  const monthlySpending = expenses
    .filter(e => e.date.startsWith(currentMonthStr))
    .reduce((sum, e) => sum + e.amount, 0);

  // Recalculate and trigger budget threshold checks on expense changes
  const checkBudgetThresholds = (newTotalExpense: number) => {
    const activeBudget = budgets.find(b => b.month === currentMonthStr);
    if (!activeBudget) return;

    const limit = activeBudget.limit;
    const spentPercent = (newTotalExpense / limit) * 100;
    
    // Simulate smart push notification if thresholds crossed
    let triggeredThreshold = 0;
    if (spentPercent >= 100) triggeredThreshold = 100;
    else if (spentPercent >= 90) triggeredThreshold = 90;
    else if (spentPercent >= 75) triggeredThreshold = 75;
    else if (spentPercent >= 50) triggeredThreshold = 50;

    if (triggeredThreshold > 0 && profile.notificationSettings.budgetThresholds) {
      onSyncLog(`[Notification Trigger] July Budget reached ${triggeredThreshold}%! Spent: ${profile.currency}${newTotalExpense.toFixed(2)} / ${profile.currency}${limit.toFixed(2)}`);
      triggerToast(`Budget Alert: reached ${triggeredThreshold}% of limit!`, 'warn');
    }
  };

  // CRUD Actions
  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    
    const parsedAmount = parseFloat(txAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("Validation Error: Amount must be greater than 0");
      return;
    }
    if (!txTitle.trim()) {
      alert("Validation Error: Title is required");
      return;
    }
    if (!txDate) {
      alert("Validation Error: Date is required");
      return;
    }

    if (modalType === 'expense') {
      const newExpense: Expense = {
        id: editingId || `exp-${Date.now()}`,
        title: txTitle,
        amount: parsedAmount,
        category: txCategory,
        date: txDate,
        paymentMethod: txPayment,
        note: txNote,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isRecurring: txIsRecurring,
        recurringInterval: txIsRecurring ? txRecurringInterval : undefined
      };

      let updatedExpenses = [];
      if (editingId) {
        updatedExpenses = expenses.map(e => e.id === editingId ? newExpense : e);
        onSyncLog(`Modified Expense: "${txTitle}" for ${profile.currency}${parsedAmount}.`);
        triggerToast("Expense updated successfully!");
      } else {
        updatedExpenses = [newExpense, ...expenses];
        onSyncLog(`Added New Expense: "${txTitle}" of ${profile.currency}${parsedAmount}.`);
        triggerToast("Expense recorded!");
      }

      setExpenses(updatedExpenses);
      LocalExpenseDatabase.saveExpenses(updatedExpenses);

      // Check budget
      const julySpent = updatedExpenses
        .filter(e => e.date.startsWith(currentMonthStr))
        .reduce((sum, e) => sum + e.amount, 0);
      checkBudgetThresholds(julySpent);

      // Save to sync queue if offline
      if (!isOnline) {
        LocalExpenseDatabase.addToSyncQueue(newExpense, 'expense', editingId ? 'edit' : 'add');
        onSyncLog(`[Offline Caching] Buffered expense "${txTitle}" in local SQLite store queue.`);
      }

    } else {
      // Income add
      const newIncome: Income = {
        id: editingId || `inc-${Date.now()}`,
        title: txTitle,
        amount: parsedAmount,
        category: txCategory, // e.g. Salary, Investment, etc.
        date: txDate,
        note: txNote,
        createdAt: new Date().toISOString()
      };

      let updatedIncomes = [];
      if (editingId) {
        updatedIncomes = incomes.map(i => i.id === editingId ? newIncome : i);
        onSyncLog(`Modified Income Record: "${txTitle}" of ${profile.currency}${parsedAmount}.`);
        triggerToast("Income updated!");
      } else {
        updatedIncomes = [newIncome, ...incomes];
        onSyncLog(`Added New Income: "${txTitle}" of ${profile.currency}${parsedAmount}.`);
        triggerToast("Income recorded!");
      }

      setIncomes(updatedIncomes);
      LocalExpenseDatabase.saveIncomes(updatedIncomes);

      if (!isOnline) {
        LocalExpenseDatabase.addToSyncQueue(newIncome, 'income', editingId ? 'edit' : 'add');
        onSyncLog(`[Offline Caching] Buffered income "${txTitle}" in local SQLite store queue.`);
      }
    }

    // Reset fields
    setTxTitle('');
    setTxAmount('');
    setTxNote('');
    setTxIsRecurring(false);
    setEditingId(null);
    setShowAddModal(false);
  };

  const handleEditExpense = (expense: Expense) => {
    setModalType('expense');
    setEditingId(expense.id);
    setTxTitle(expense.title);
    setTxAmount(expense.amount.toString());
    setTxCategory(expense.category);
    setTxPayment(expense.paymentMethod);
    setTxDate(expense.date);
    setTxNote(expense.note);
    setTxIsRecurring(!!expense.isRecurring);
    if (expense.recurringInterval) setTxRecurringInterval(expense.recurringInterval);
    setShowAddModal(true);
  };

  const handleEditIncome = (income: Income) => {
    setModalType('income');
    setEditingId(income.id);
    setTxTitle(income.title);
    setTxAmount(income.amount.toString());
    setTxCategory(income.category);
    setTxDate(income.date);
    setTxNote(income.note);
    setTxIsRecurring(false);
    setShowAddModal(true);
  };

  const handleDeleteExpense = (id: string, title: string) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    LocalExpenseDatabase.saveExpenses(updated);
    onSyncLog(`Deleted Expense ID "${id}" ("${title}").`);
    triggerToast(`Deleted "${title}"`);

    if (!isOnline) {
      LocalExpenseDatabase.addToSyncQueue({ id }, 'expense', 'delete');
    }
  };

  const handleDeleteIncome = (id: string, title: string) => {
    const updated = incomes.filter(i => i.id !== id);
    setIncomes(updated);
    LocalExpenseDatabase.saveIncomes(updated);
    onSyncLog(`Deleted Income ID "${id}" ("${title}").`);
    triggerToast(`Deleted "${title}"`);

    if (!isOnline) {
      LocalExpenseDatabase.addToSyncQueue({ id }, 'income', 'delete');
    }
  };

  // Custom category creation
  const handleAddCustomCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCategoryName.trim()) return;

    const newCat: Category = {
      id: `cat-custom-${Date.now()}`,
      name: customCategoryName.trim(),
      icon: 'Grid',
      color: customCategoryColor,
      isCustom: true
    };

    const updated = [...categories, newCat];
    setCategories(updated);
    LocalExpenseDatabase.saveCategories(updated);
    onSyncLog(`Created Custom Category: "${customCategoryName}" with color ${customCategoryColor}.`);
    
    setCustomCategoryName('');
    setShowCustomCatForm(false);
    setTxCategory(newCat.name); // Auto-select newly added category
  };

  // Auth logins
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authScreen === 'login') {
      setIsLoggedIn(true);
      onSyncLog(`[Firebase Auth] Secure sign-in success: user verified [${authEmail}].`);
      triggerToast("Welcome back, Nikhil!", "success");
    } else if (authScreen === 'register') {
      setProfile({
        ...profile,
        name: authName,
        email: authEmail,
        photo: '👋'
      });
      setIsLoggedIn(true);
      onSyncLog(`[Firebase Auth & Firestore] Created new user profile for [${authEmail}].`);
      triggerToast("Account created successfully!");
    } else {
      // Forgot password
      onSyncLog(`[Firebase Auth] Password reset link securely dispatched to ${authEmail}.`);
      alert(`A secure password reset verification link has been sent to ${authEmail}`);
      setAuthScreen('login');
    }
  };

  // Budget Adjustments
  const handleUpdateBudgetLimit = (newLimit: number) => {
    const updated = budgets.map(b => {
      if (b.month === currentMonthStr) {
        return { ...b, limit: newLimit, remaining: newLimit - b.spent };
      }
      return b;
    });
    setBudgets(updated);
    LocalExpenseDatabase.saveBudgets(updated);
    onSyncLog(`Adjusted July 2026 Budget limit to ${profile.currency}${newLimit}.`);
    triggerToast("Budget limit updated!");
  };

  // Date Filtering Utility
  const filterByDateRange = (itemDate: string) => {
    const item = new Date(itemDate);
    const today = new Date(todayStr);

    if (selectedFilterDate === 'Today') {
      return itemDate === todayStr;
    }
    if (selectedFilterDate === 'Week') {
      const diffTime = Math.abs(today.getTime() - item.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7 && item <= today;
    }
    if (selectedFilterDate === 'Month') {
      return itemDate.startsWith(currentMonthStr);
    }
    if (selectedFilterDate === 'Year') {
      return itemDate.startsWith('2026');
    }
    if (selectedFilterDate === 'Custom') {
      return itemDate >= customStart && itemDate <= customEnd;
    }
    return true;
  };

  // Apply search query and multi-criteria filters
  const filteredExpensesList = expenses.filter(e => {
    // Search
    const query = searchQuery.toLowerCase();
    const matchesSearch = e.title.toLowerCase().includes(query) || 
                          e.category.toLowerCase().includes(query) || 
                          e.note.toLowerCase().includes(query);
    
    // Category Filter
    const matchesCategory = filterCategory === 'All' || e.category === filterCategory;
    
    // Payment Method Filter
    const matchesPayment = filterPayment === 'All' || e.paymentMethod === filterPayment;

    // Amount Range
    const valMin = parseFloat(filterMinAmount);
    const valMax = parseFloat(filterMaxAmount);
    const matchesMin = isNaN(valMin) || e.amount >= valMin;
    const matchesMax = isNaN(valMax) || e.amount <= valMax;

    // Date
    const matchesDate = filterByDateRange(e.date);

    return matchesSearch && matchesCategory && matchesPayment && matchesMin && matchesMax && matchesDate;
  });

  // Calculate category aggregates for Pie Chart
  const categoryAggregates = filteredExpensesList.reduce((acc: any, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const pieChartData = Object.keys(categoryAggregates).map(catName => {
    const catObj = categories.find(c => c.name === catName) || { color: '#6B7280' };
    return {
      name: catName,
      amount: categoryAggregates[catName],
      color: catObj.color
    };
  });

  const totalFilteredExpense = filteredExpensesList.reduce((sum, e) => sum + e.amount, 0);

  // Generate real dynamic CSV reports downloadable
  const exportReportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Type,Title,Amount,Category,Date,Payment Method,Note\n";
    
    filteredExpensesList.forEach(e => {
      csvContent += `Expense,"${e.title}",${e.amount},"${e.category}",${e.date},"${e.paymentMethod}","${e.note}"\n`;
    });

    incomes.filter(i => filterByDateRange(i.date)).forEach(i => {
      csvContent += `Income,"${i.title}",${i.amount},"${i.category}",${i.date},N/A,"${i.note}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Expense_Report_${selectedFilterDate}_${todayStr}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onSyncLog(`Generated secure CSV Report download containing ${filteredExpensesList.length} transactional records.`);
    triggerToast("Report CSV downloaded!");
  };

  const printReportPDF = () => {
    onSyncLog("Preparing print layout frame for system PDF printing...");
    window.print();
  };

  return (
    <div id="phone-simulation-frame" className="relative mx-auto w-[330px] h-[670px] bg-slate-900 rounded-[45px] p-3 shadow-2xl border-4 border-slate-700/80 overflow-hidden select-none flex flex-col font-sans">
      
      {/* Device Bezel Hardware Notch */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-slate-950 rounded-full z-50 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-slate-850/80 mr-2"></div>
        <div className="w-8 h-1 rounded bg-slate-800/60"></div>
      </div>

      {/* Internal Phone Operating Canvas */}
      <div className={`flex-1 rounded-[34px] overflow-hidden flex flex-col relative ${profile.theme === 'dark' ? 'bg-zinc-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
        
        {/* Status Bar */}
        <div className="h-9 px-5 pt-3.5 flex items-center justify-between text-[11px] font-semibold z-40 select-none bg-indigo-900/10 backdrop-blur-md">
          <span className="font-mono text-xs">{new Date('2026-07-08T05:33:40-07:00').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <div className="flex items-center gap-1.5">
            <button 
              id="btn-conn-toggle"
              onClick={toggleConnection} 
              className="p-0.5 hover:bg-slate-700/20 rounded-full transition-all cursor-pointer"
              title="Toggle Online/Offline Mode"
            >
              {isOnline ? (
                <Wifi size={13} className="text-emerald-500 animate-pulse" />
              ) : (
                <WifiOff size={13} className="text-amber-500 animate-bounce" />
              )}
            </button>
            <span className={`text-[9px] px-1 rounded-full ${isOnline ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
              {isOnline ? 'Cloud' : 'Offline'}
            </span>
            <Battery size={13} className="opacity-90" />
          </div>
        </div>

        {/* Sync Toast Alert Popup */}
        {activeToast && (
          <div className="absolute top-11 left-4 right-4 z-50 animate-bounce duration-500">
            <div className={`p-2.5 rounded-xl shadow-lg border text-xs font-semibold flex items-center gap-2 ${
              activeToast.type === 'warn' 
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-500' 
                : activeToast.type === 'info' 
                  ? 'bg-sky-500/10 border-sky-500/40 text-sky-400' 
                  : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
            }`}>
              <CheckCircle size={14} className="flex-shrink-0" />
              <span className="leading-snug">{activeToast.message}</span>
            </div>
          </div>
        )}

        {/* SCREEN PORTALS */}
        {!isLoggedIn ? (
          /* AUTH SCREEN GATEWAY */
          <div className="flex-1 p-5 flex flex-col justify-center bg-indigo-950/20">
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-md mb-2">
                <DollarSign size={28} className="text-white" />
              </div>
              <h1 className="text-lg font-display font-bold text-indigo-400">Expensio M3</h1>
              <p className="text-[10px] text-slate-400 mt-1">Material 3 Firestore Ecosystem</p>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3.5 bg-slate-900/30 p-4 rounded-2xl border border-slate-800/40">
              {authScreen === 'register' && (
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold mb-1">Display Name</label>
                  <input
                    id="auth-name-input"
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-lg py-1.5 px-3 text-xs outline-none focus:border-indigo-500 text-slate-100"
                    placeholder="Enter your name"
                  />
                </div>
              )}

              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">Email Address</label>
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-slate-950/60 border border-slate-800 rounded-lg py-1.5 px-3 text-xs outline-none focus:border-indigo-500 text-slate-100"
                  placeholder="name@domain.com"
                />
              </div>

              {authScreen !== 'forgot' && (
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold mb-1">Password</label>
                  <input
                    id="auth-pass-input"
                    type="password"
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-lg py-1.5 px-3 text-xs outline-none focus:border-indigo-500 text-slate-100"
                    placeholder="••••••••"
                  />
                </div>
              )}

              <button
                id="auth-submit-btn"
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-xl text-xs font-bold text-white transition-all shadow-md cursor-pointer mt-2"
              >
                {authScreen === 'login' ? 'Sign In' : authScreen === 'register' ? 'Create Account' : 'Reset Password'}
              </button>
            </form>

            <div className="flex justify-between items-center mt-4 text-[10px] px-2 text-slate-400">
              {authScreen === 'login' ? (
                <>
                  <button id="auth-to-forgot" onClick={() => setAuthScreen('forgot')} className="hover:underline">Forgot password?</button>
                  <button id="auth-to-register" onClick={() => setAuthScreen('register')} className="font-semibold text-indigo-400 hover:underline">Sign up</button>
                </>
              ) : (
                <button id="auth-to-login" onClick={() => setAuthScreen('login')} className="hover:underline text-indigo-400 font-semibold mx-auto">Back to Log In</button>
              )}
            </div>

            <div className="relative my-4 flex py-1 items-center">
              <div className="flex-grow border-t border-slate-800/60"></div>
              <span className="flex-shrink mx-2 text-[8px] text-slate-500 uppercase tracking-widest">or</span>
              <div className="flex-grow border-t border-slate-800/60"></div>
            </div>

            <button
              id="google-signin-btn"
              onClick={() => {
                setIsLoggedIn(true);
                onSyncLog("[Firebase Auth] Popup OAuth success: Google login verified [nikhilgoud424@gmail.com].");
                triggerToast("Signed in via Google!", "success");
              }}
              className="flex items-center justify-center gap-2 w-full py-1.5 border border-slate-800 rounded-xl bg-slate-900/20 hover:bg-slate-900/40 text-xs text-slate-300 transition-all cursor-pointer"
            >
              <svg className="h-3 w-3" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22-.03-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              Sign In with Google
            </button>
          </div>
        ) : (
          /* ACTIVE INTERACTIVE MOBILE CONTAINER */
          <div className="flex-1 flex flex-col min-h-0">
            
            {/* Header branding */}
            <div className="px-4 py-2 border-b border-slate-800/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{profile.photo}</span>
                <div>
                  <h3 className="text-xs font-bold leading-none">{profile.name}</h3>
                  <span className="text-[9px] text-slate-400">Verified Client</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  id="notif-bell-btn"
                  onClick={() => triggerToast("All systems synchronized with Cloud!", "info")}
                  className="p-1.5 hover:bg-slate-700/20 rounded-lg text-slate-400 hover:text-slate-200 transition-all cursor-pointer relative"
                >
                  <Bell size={14} />
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                </button>
                <button
                  id="auth-logout-btn"
                  onClick={() => {
                    setIsLoggedIn(false);
                    onSyncLog("[Firebase Auth] Session cleared. User logged out securely.");
                  }}
                  className="p-1.5 hover:bg-red-500/10 rounded-lg text-red-400 transition-all cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut size={14} />
                </button>
              </div>
            </div>

            {/* Content Portals based on Active Navigation Item */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
              
              {activeTab === 'dashboard' && (
                <>
                  {/* Dashboard Balance Card */}
                  <div className="bg-indigo-600 text-white rounded-2xl p-4 shadow-md space-y-3 relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 opacity-10">
                      <DollarSign size={110} />
                    </div>
                    <div>
                      <span className="text-[10px] text-indigo-200 uppercase font-semibold tracking-wider block">Net Account Balance</span>
                      <span className="text-2xl font-bold font-display leading-tight block">
                        {profile.currency}{netBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-indigo-500/40">
                      <div>
                        <span className="text-[9px] text-indigo-200 block">Total Income</span>
                        <div className="flex items-center gap-1 mt-0.5 text-xs font-bold">
                          <TrendingUp size={12} className="text-emerald-300" />
                          <span>{profile.currency}{totalIncome.toFixed(0)}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-[9px] text-indigo-200 block">Total Expenses</span>
                        <div className="flex items-center gap-1 mt-0.5 text-xs font-bold">
                          <TrendingDown size={12} className="text-red-300" />
                          <span>{profile.currency}{totalExpense.toFixed(0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Period Mini metrics */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-900/30 p-2 rounded-xl border border-slate-800/40 text-center">
                      <span className="text-[8px] text-slate-400 block uppercase font-bold">Today</span>
                      <span className="text-xs font-bold text-red-400">{profile.currency}{todaySpending.toFixed(1)}</span>
                    </div>
                    <div className="bg-slate-900/30 p-2 rounded-xl border border-slate-800/40 text-center">
                      <span className="text-[8px] text-slate-400 block uppercase font-bold">This Week</span>
                      <span className="text-xs font-bold text-red-400">{profile.currency}{weeklySpending.toFixed(1)}</span>
                    </div>
                    <div className="bg-slate-900/30 p-2 rounded-xl border border-slate-800/40 text-center">
                      <span className="text-[8px] text-slate-400 block uppercase font-bold">This Month</span>
                      <span className="text-xs font-bold text-red-400">{profile.currency}{monthlySpending.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Swipe Actions Helper Banner */}
                  <div className="bg-indigo-500/5 p-2 rounded-xl border border-indigo-500/20 text-center">
                    <p className="text-[9px] text-indigo-400 leading-tight">
                      💡 Click the options dots on any transaction to Edit or Delete!
                    </p>
                  </div>

                  {/* Transactions Headers & Filters */}
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Transactions Ledger</h4>
                    <button
                      id="btn-drawer-open"
                      onClick={() => setShowFilterDrawer(true)}
                      className="flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[10px] font-semibold text-slate-300 rounded-lg cursor-pointer"
                    >
                      <Filter size={10} />
                      Filter & Search
                    </button>
                  </div>

                  {/* Transactions List View */}
                  <div className="space-y-2">
                    {filteredExpensesList.length === 0 ? (
                      <div className="text-center p-8 border border-dashed border-slate-800 rounded-2xl">
                        <FolderMinus className="mx-auto text-slate-500 mb-1.5" size={24} />
                        <span className="text-[10px] text-slate-500 block">No matching ledger items. Click + to add!</span>
                      </div>
                    ) : (
                      filteredExpensesList.map(e => (
                        <div 
                          key={e.id} 
                          id={`tx-card-${e.id}`}
                          className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/50 hover:bg-slate-900/60 transition-all flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center flex-shrink-0">
                              {getCategoryIcon(e.category)}
                            </div>
                            <div className="min-w-0">
                              <h5 className="text-[11px] font-bold truncate leading-tight">{e.title}</h5>
                              <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-[8px] px-1 py-0.2 bg-slate-800 text-slate-400 rounded">
                                  {e.paymentMethod}
                                </span>
                                <span className="text-[8px] text-slate-500">{e.date}</span>
                                {e.isRecurring && (
                                  <span className="text-[8px] px-1 bg-violet-500/10 text-violet-400 rounded">
                                    🔁 {e.recurringInterval}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-red-500 font-mono">
                              -{profile.currency}{e.amount.toFixed(2)}
                            </span>
                            
                            {/* Actions Group click */}
                            <div className="flex items-center gap-1 border-l border-slate-800 pl-1.5">
                              <button
                                id={`tx-edit-${e.id}`}
                                onClick={() => handleEditExpense(e)}
                                className="p-1 hover:bg-indigo-500/10 text-indigo-400 rounded cursor-pointer"
                              >
                                <Edit3 size={11} />
                              </button>
                              <button
                                id={`tx-del-${e.id}`}
                                onClick={() => handleDeleteExpense(e.id, e.title)}
                                className="p-1 hover:bg-red-500/10 text-red-400 rounded cursor-pointer"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}

              {activeTab === 'budget' && (
                <>
                  <div className="bg-slate-900/30 p-4 rounded-2xl border border-slate-800/40 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white leading-none">July 2026 Budget</h4>
                        <span className="text-[9px] text-slate-400 mt-1 block">Monthly structural controls</span>
                      </div>
                      <span className="text-xs font-bold text-indigo-400 font-mono">
                        {budgets.find(b => b.month === currentMonthStr)?.limit ? 'Active' : 'Unconfigured'}
                      </span>
                    </div>

                    {/* Progress Slider representation */}
                    {(() => {
                      const budget = budgets.find(b => b.month === currentMonthStr) || { limit: 1500, spent: monthlySpending, remaining: 1500 - monthlySpending };
                      const spentPercent = Math.min((monthlySpending / budget.limit) * 100, 100);
                      return (
                        <div className="space-y-2">
                          <div className="flex justify-between items-end text-[10px]">
                            <span className="text-slate-400">Spent: <strong className="text-red-400 font-mono">{profile.currency}{monthlySpending.toFixed(2)}</strong></span>
                            <span className="text-slate-400">Limit: <strong className="text-white font-mono">{profile.currency}{budget.limit.toFixed(0)}</strong></span>
                          </div>
                          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                spentPercent >= 90 ? 'bg-red-500' : spentPercent >= 75 ? 'bg-amber-500' : 'bg-indigo-500'
                              }`}
                              style={{ width: `${spentPercent}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between items-center text-[9px] text-slate-500">
                            <span>{spentPercent.toFixed(0)}% Utilized</span>
                            <span>{profile.currency}{(budget.limit - monthlySpending).toFixed(2)} Remaining</span>
                          </div>

                          {/* Interactive range slider to adjust limit */}
                          <div className="pt-3 border-t border-slate-800/60">
                            <label className="block text-[9px] text-slate-400 font-semibold mb-1">Set Limit Goal</label>
                            <input
                              id="budget-slider-input"
                              type="range"
                              min="500"
                              max="5000"
                              step="100"
                              value={budget.limit}
                              onChange={(e) => handleUpdateBudgetLimit(parseInt(e.target.value))}
                              className="w-full accent-indigo-500 bg-slate-850 rounded-lg cursor-pointer h-1"
                            />
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Budget alerts settings log */}
                  <div className="bg-slate-900/20 p-4 rounded-2xl border border-slate-800/40 space-y-2">
                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Alert thresholds</h5>
                    <ul className="text-[10px] text-slate-400 space-y-2">
                      <li className="flex items-center justify-between">
                        <span>⚠️ 50% Threshold warning</span>
                        <span className="text-emerald-400 font-semibold font-mono">Enabled</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>⚠️ 75% Threshold warning</span>
                        <span className="text-emerald-400 font-semibold font-mono">Enabled</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>⚠️ 90% Warning (Amber state)</span>
                        <span className="text-emerald-400 font-semibold font-mono">Enabled</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>🚨 100% Exceeded warning</span>
                        <span className="text-emerald-400 font-semibold font-mono">Enabled</span>
                      </li>
                    </ul>
                  </div>
                </>
              )}

              {activeTab === 'reports' && (
                <>
                  <div className="bg-slate-900/30 p-4 rounded-2xl border border-slate-800/40 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-white leading-none">Dynamic Analytics</h4>
                      <span className="text-[9px] text-slate-400 mt-1 block">Category Distribution ({selectedFilterDate})</span>
                    </div>

                    {/* Highly responsive interactive SVG Pie Chart */}
                    <div className="flex items-center justify-around py-2">
                      {pieChartData.length === 0 ? (
                        <div className="text-[10px] text-slate-500">Add transactions to generate chart insights.</div>
                      ) : (
                        <>
                          <svg className="w-24 h-24 transform -rotate-90">
                            {(() => {
                              let accumulatedPercent = 0;
                              return pieChartData.map((slice, idx) => {
                                const percent = (slice.amount / totalFilteredExpense) * 100;
                                const strokeDash = `${percent} 100`;
                                const strokeOffset = `-${accumulatedPercent}`;
                                accumulatedPercent += percent;
                                return (
                                  <circle
                                    key={idx}
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    fill="transparent"
                                    stroke={slice.color}
                                    strokeWidth="4"
                                    strokeDasharray={strokeDash}
                                    strokeDashoffset={strokeOffset}
                                    pathLength="100"
                                    className="transition-all duration-300"
                                  />
                                );
                              });
                            })()}
                          </svg>

                          <div className="space-y-1">
                            {pieChartData.slice(0, 4).map((slice, i) => (
                              <div key={i} className="flex items-center gap-1.5 text-[9px] text-slate-400">
                                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: slice.color }}></span>
                                <span className="truncate max-w-[100px] font-medium text-white">{slice.name}</span>
                                <span className="font-mono text-[8px]">({((slice.amount / totalFilteredExpense) * 100).toFixed(0)}%)</span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Range and selection exports */}
                  <div className="bg-slate-900/20 p-4 rounded-2xl border border-slate-800/40 space-y-3">
                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Export Ledger Reports</h5>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        id="btn-export-csv"
                        onClick={exportReportCSV}
                        className="flex items-center justify-center gap-1 py-1.5 bg-slate-850 hover:bg-slate-800 rounded-lg text-[10px] font-bold border border-slate-700/60 cursor-pointer"
                      >
                        <FileText size={12} className="text-emerald-400" />
                        Download CSV
                      </button>
                      <button
                        id="btn-print-pdf"
                        onClick={printReportPDF}
                        className="flex items-center justify-center gap-1 py-1.5 bg-slate-850 hover:bg-slate-800 rounded-lg text-[10px] font-bold border border-slate-700/60 cursor-pointer"
                      >
                        <TrendingDown size={12} className="text-sky-400" />
                        Print PDF Report
                      </button>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'profile' && (
                <>
                  <div className="bg-slate-900/30 p-4 rounded-2xl border border-slate-800/40 space-y-4">
                    <div className="text-center pb-2 border-b border-slate-800/60">
                      <span className="text-4xl block mb-1">{profile.photo}</span>
                      <h4 className="text-sm font-bold text-white">{profile.name}</h4>
                      <span className="text-[9px] text-slate-500">{profile.email}</span>
                    </div>

                    {/* Change Profile Details */}
                    <div className="space-y-3 text-[10px]">
                      <div>
                        <label className="block text-slate-400 mb-1 font-semibold">Display Username</label>
                        <input
                          id="profile-name-input"
                          type="text"
                          value={profile.name}
                          onChange={(e) => {
                            const updated = { ...profile, name: e.target.value };
                            setProfile(updated);
                            LocalExpenseDatabase.saveProfile(updated);
                          }}
                          className="w-full bg-slate-950/80 border border-slate-800 rounded-lg py-1 px-2 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-slate-400 mb-1 font-semibold">Active Currency</label>
                          <select
                            id="profile-currency-select"
                            value={profile.currency}
                            onChange={(e) => {
                              const updated = { ...profile, currency: e.target.value };
                              setProfile(updated);
                              LocalExpenseDatabase.saveProfile(updated);
                              onSyncLog(`Changed system local currency display to ${e.target.value}.`);
                            }}
                            className="w-full bg-slate-950/80 border border-slate-800 rounded-lg py-1 px-2 text-[11px] text-slate-200 outline-none cursor-pointer"
                          >
                            <option value="$">USD ($)</option>
                            <option value="₹">INR (₹)</option>
                            <option value="€">EUR (€)</option>
                            <option value="£">GBP (£)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-slate-400 mb-1 font-semibold">System Theme</label>
                          <select
                            id="profile-theme-select"
                            value={profile.theme}
                            onChange={(e) => {
                              const updated = { ...profile, theme: e.target.value as any };
                              setProfile(updated);
                              LocalExpenseDatabase.saveProfile(updated);
                              onSyncLog(`Updated Material 3 theme preferences to: ${e.target.value}.`);
                            }}
                            className="w-full bg-slate-950/80 border border-slate-800 rounded-lg py-1 px-2 text-[11px] text-slate-200 outline-none cursor-pointer"
                          >
                            <option value="dark">M3 Dark</option>
                            <option value="light">M3 Light</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Bottom Navigation controls */}
            <div className="h-14 border-t border-slate-800/40 bg-indigo-950/10 backdrop-blur-md flex items-center justify-around px-2 relative">
              
              {/* FAB button for quick ledger entry */}
              <button
                id="btn-add-tx-fab"
                onClick={() => {
                  setEditingId(null);
                  setTxTitle('');
                  setTxAmount('');
                  setTxNote('');
                  setShowAddModal(true);
                }}
                className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-11 h-11 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer z-40 border-2 border-slate-900"
                title="Add Ledger Entry"
              >
                <Plus size={20} />
              </button>

              <button
                id="nav-dash"
                onClick={() => setActiveTab('dashboard')}
                className={`flex flex-col items-center gap-0.5 text-[9px] font-semibold transition-all cursor-pointer ${activeTab === 'dashboard' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <SlidersHorizontal size={15} />
                <span>Dashboard</span>
              </button>

              <button
                id="nav-budget"
                onClick={() => setActiveTab('budget')}
                className={`flex flex-col items-center gap-0.5 text-[9px] font-semibold transition-all cursor-pointer ${activeTab === 'budget' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'} mr-6`}
              >
                <CreditCard size={15} />
                <span>Budget</span>
              </button>

              <button
                id="nav-reports"
                onClick={() => setActiveTab('reports')}
                className={`flex flex-col items-center gap-0.5 text-[9px] font-semibold transition-all cursor-pointer ${activeTab === 'reports' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'} ml-6`}
              >
                <PieIcon size={15} />
                <span>Reports</span>
              </button>

              <button
                id="nav-profile"
                onClick={() => setActiveTab('profile')}
                className={`flex flex-col items-center gap-0.5 text-[9px] font-semibold transition-all cursor-pointer ${activeTab === 'profile' ? 'text-indigo-400' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <User size={15} />
                <span>Profile</span>
              </button>
            </div>

          </div>
        )}

      </div>

      {/* MODAL: ADD/EDIT LEDGER TRANSACTION */}
      {showAddModal && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex flex-col justify-end">
          <div className="bg-slate-900 rounded-t-3xl border-t border-slate-800 p-4 max-h-[90%] overflow-y-auto space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {editingId ? 'Edit Ledger Item' : 'New Ledger Item'}
              </h4>
              <button
                id="close-add-modal-btn"
                onClick={() => setShowAddModal(false)}
                className="p-1 hover:bg-slate-800 rounded-full text-slate-400 transition-all cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            {/* Type selector */}
            <div className="grid grid-cols-2 gap-1 bg-slate-950 p-1 rounded-xl">
              <button
                id="btn-modal-type-expense"
                onClick={() => {
                  setModalType('expense');
                  setTxCategory('Food');
                }}
                className={`py-1.5 text-[10px] font-bold rounded-lg cursor-pointer transition-all ${modalType === 'expense' ? 'bg-red-500/10 text-red-400 border border-red-500/30' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Expense Outflow
              </button>
              <button
                id="btn-modal-type-income"
                onClick={() => {
                  setModalType('income');
                  setTxCategory('Salary');
                }}
                className={`py-1.5 text-[10px] font-bold rounded-lg cursor-pointer transition-all ${modalType === 'income' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Income Inflow
              </button>
            </div>

            <form onSubmit={handleAddTransaction} className="space-y-3 text-[10px]">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Title description*</label>
                <input
                  id="tx-title-input"
                  type="text"
                  required
                  placeholder="e.g. Whole Foods Groceries"
                  value={txTitle}
                  onChange={(e) => setTxTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 outline-none focus:border-indigo-500 text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Amount ({profile.currency})*</label>
                  <input
                    id="tx-amount-input"
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 outline-none focus:border-indigo-500 text-slate-100 text-xs font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Date of item*</label>
                  <input
                    id="tx-date-input"
                    type="date"
                    required
                    value={txDate}
                    onChange={(e) => setTxDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 outline-none focus:border-indigo-500 text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Category selection</label>
                  <div className="flex gap-1.5">
                    <select
                      id="tx-category-select"
                      value={txCategory}
                      onChange={(e) => setTxCategory(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 outline-none text-slate-200 cursor-pointer"
                    >
                      {modalType === 'expense' ? (
                        categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)
                      ) : (
                        ['Salary', 'Investment', 'Gift', 'Other'].map(n => <option key={n} value={n}>{n}</option>)
                      )}
                    </select>
                    {modalType === 'expense' && (
                      <button
                        id="btn-show-custom-cat"
                        type="button"
                        onClick={() => setShowCustomCatForm(!showCustomCatForm)}
                        className="px-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-indigo-400 font-bold text-xs"
                        title="Add Custom Category"
                      >
                        +
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Payment method</label>
                  <select
                    id="tx-payment-select"
                    value={txPayment}
                    onChange={(e) => setTxPayment(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 outline-none text-slate-200 cursor-pointer"
                  >
                    {PAYMENT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>

              {/* Custom Category input inline */}
              {showCustomCatForm && (
                <div className="bg-slate-950 p-2.5 rounded-lg border border-indigo-500/20 space-y-2">
                  <h5 className="text-[9px] font-bold text-indigo-400">Create Custom Category</h5>
                  <div className="flex gap-2">
                    <input
                      id="custom-cat-name"
                      type="text"
                      placeholder="Category name"
                      value={customCategoryName}
                      onChange={(e) => setCustomCategoryName(e.target.value)}
                      className="flex-1 bg-slate-900 border border-slate-800 rounded py-1 px-2 outline-none text-slate-100"
                    />
                    <input
                      id="custom-cat-color"
                      type="color"
                      value={customCategoryColor}
                      onChange={(e) => setCustomCategoryColor(e.target.value)}
                      className="w-8 h-6 bg-transparent border-0 cursor-pointer"
                    />
                    <button
                      id="btn-add-custom-cat"
                      type="button"
                      onClick={handleAddCustomCategory}
                      className="bg-indigo-600 px-2 py-1 rounded text-[10px] text-white font-bold"
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}

              {/* Recurring schedule check */}
              {modalType === 'expense' && (
                <div className="bg-slate-950/40 p-2 rounded-lg border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <input
                      id="tx-recurring-check"
                      type="checkbox"
                      checked={txIsRecurring}
                      onChange={(e) => setTxIsRecurring(e.target.checked)}
                      className="accent-indigo-500 h-3 w-3 cursor-pointer"
                    />
                    <span className="text-slate-400 font-semibold">Enable recurring transaction</span>
                  </div>
                  {txIsRecurring && (
                    <select
                      id="tx-recurring-interval"
                      value={txRecurringInterval}
                      onChange={(e: any) => setTxRecurringInterval(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[9px] outline-none text-slate-200 cursor-pointer"
                    >
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                      <option value="Yearly">Yearly</option>
                    </select>
                  )}
                </div>
              )}

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Notes / Description</label>
                <textarea
                  id="tx-note-input"
                  placeholder="Additional context notes..."
                  value={txNote}
                  onChange={(e) => setTxNote(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 px-3 outline-none focus:border-indigo-500 text-slate-100 resize-none"
                />
              </div>

              <button
                id="tx-save-btn"
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-xl text-xs font-bold text-white transition-all shadow-md cursor-pointer pt-2"
              >
                {editingId ? 'Update Record' : 'Save Transaction'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FILTER DRAWER / SEARCH ADVANCED OVERLAY */}
      {showFilterDrawer && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex flex-col justify-end">
          <div className="bg-slate-900 rounded-t-3xl border-t border-slate-800 p-4 max-h-[90%] overflow-y-auto space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Filter Ledger Transactions</h4>
              <button
                id="close-filter-drawer-btn"
                onClick={() => setShowFilterDrawer(false)}
                className="p-1 hover:bg-slate-800 rounded-full text-slate-400 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            {/* Instant search input */}
            <div className="relative">
              <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
              <input
                id="search-tx-input"
                type="text"
                placeholder="Search Title, Category, Note..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 pl-8 pr-3 text-xs outline-none focus:border-indigo-500 text-slate-100"
              />
            </div>

            <div className="space-y-3 text-[10px]">
              {/* Date filters */}
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Date Filtering</label>
                <div className="grid grid-cols-5 gap-1 bg-slate-950 p-1 rounded-lg">
                  {['Today', 'Week', 'Month', 'Year', 'Custom'].map((df: any) => (
                    <button
                      key={df}
                      id={`date-filt-${df}`}
                      type="button"
                      onClick={() => setSelectedFilterDate(df)}
                      className={`py-1 text-[8px] font-bold rounded-md cursor-pointer transition-all ${selectedFilterDate === df ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      {df}
                    </button>
                  ))}
                </div>

                {selectedFilterDate === 'Custom' && (
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <input
                      id="custom-start-date"
                      type="date"
                      value={customStart}
                      onChange={(e) => setCustomStart(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded p-1 text-slate-100 text-[9px]"
                    />
                    <input
                      id="custom-end-date"
                      type="date"
                      value={customEnd}
                      onChange={(e) => setCustomEnd(e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded p-1 text-slate-100 text-[9px]"
                    />
                  </div>
                )}
              </div>

              {/* Multi Category and Payment selectors */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">By Category</label>
                  <select
                    id="filter-category-select"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 outline-none text-slate-200 cursor-pointer"
                  >
                    <option value="All">All Categories</option>
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">By Payment</label>
                  <select
                    id="filter-payment-select"
                    value={filterPayment}
                    onChange={(e) => setFilterPayment(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 outline-none text-slate-200 cursor-pointer"
                  >
                    <option value="All">All Payments</option>
                    {PAYMENT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
              </div>

              {/* Amount ranges */}
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">By Amount Range</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    id="filter-min-amt"
                    type="number"
                    placeholder="Min Amount"
                    value={filterMinAmount}
                    onChange={(e) => setFilterMinAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 outline-none text-slate-100"
                  />
                  <input
                    id="filter-max-amt"
                    type="number"
                    placeholder="Max Amount"
                    value={filterMaxAmount}
                    onChange={(e) => setFilterMaxAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1 px-2 outline-none text-slate-100"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  id="btn-filter-reset"
                  onClick={() => {
                    setFilterCategory('All');
                    setFilterPayment('All');
                    setFilterMinAmount('');
                    setFilterMaxAmount('');
                    setSearchQuery('');
                    setSelectedFilterDate('Month');
                  }}
                  className="flex-1 py-1.5 border border-slate-800 text-slate-400 rounded-xl hover:text-slate-200 font-bold cursor-pointer"
                >
                  Reset
                </button>
                <button
                  id="btn-filter-apply"
                  onClick={() => setShowFilterDrawer(false)}
                  className="flex-1 py-1.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 font-bold cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
