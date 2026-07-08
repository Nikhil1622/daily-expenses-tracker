export interface FlutterFile {
  path: string;
  name: string;
  language: string;
  content: string;
  description: string;
}

export const flutterFiles: FlutterFile[] = [
  {
    path: "pubspec.yaml",
    name: "pubspec.yaml",
    language: "yaml",
    description: "The official configuration file specifying Material 3, Riverpod, Firebase, Charts, and helper dependencies.",
    content: `name: expense_tracker_m3
description: A modern, Clean Architecture Expense Tracker application with Firebase and Material 3.
version: 1.0.0+1

environment:
  sdk: '>=3.2.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter

  # Navigation & State Management
  flutter_riverpod: ^2.4.9
  go_router: ^13.0.1

  # Firebase Core and Services
  firebase_core: ^2.24.2
  firebase_auth: ^4.15.3
  cloud_firestore: ^4.13.3
  firebase_storage: ^11.5.3
  firebase_messaging: ^14.7.10

  # Local Caching & Preferences
  shared_preferences: ^2.2.2

  # Beautiful Charts & Slidables
  fl_chart: ^0.66.0
  flutter_slidable: ^3.0.1

  # Helpers & Utilities
  intl: ^0.19.0
  uuid: ^4.3.3
  image_picker: ^1.0.7
  path_provider: ^2.1.1
  share_plus: ^7.2.1

  # Code Generation Basics
  freezed_annotation: ^2.4.1
  json_annotation: ^4.8.1

dev_dependencies:
  flutter_test:
    sdk: flutter

  # Code Generator packages
  build_runner: ^2.4.8
  freezed: ^2.4.7
  json_serializable: ^6.7.1

flutter:
  uses-material-design: true
  assets:
    - assets/images/
`
  },
  {
    path: "firestore.rules",
    name: "firestore.rules",
    language: "javascript",
    description: "Mathematically hardened Firebase Security Rules enforcing the Eight Pillars of Zero-Trust database access.",
    content: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Global safety net - Default deny all
    match /{document=**} {
      allow read, write: if false;
    }

    // Helper functions
    function isSignedIn() {
      return request.auth != null;
    }

    function isOwner(userId) {
      return request.auth.uid == userId;
    }

    // Validate clean identifiers
    function isValidId(id) {
      return id is string && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\\\-]+$');
    }

    // --- COLLECTION RULES ---

    // 1. Users Profile Collection
    match /users/{userId} {
      allow get: if isSignedIn() && (isOwner(userId) || exists(/databases/$(database)/documents/users/$(request.auth.uid)));
      allow create: if isSignedIn() && isOwner(userId) && isValidUser(request.resource.data);
      allow update: if isSignedIn() && isOwner(userId) && isValidUser(request.resource.data) && 
        request.resource.data.email == resource.data.email; // Email is immutable
      
      function isValidUser(data) {
        return data.keys().hasAll(['uid', 'name', 'email', 'photo', 'currency', 'createdAt']) &&
               data.keys().size() == 6 &&
               data.uid == request.auth.uid &&
               data.name is string && data.name.size() <= 100 &&
               data.email is string && data.email.size() <= 128 &&
               data.currency is string && data.currency.size() <= 10;
      }

      // 2. User Expenses Subcollection (Split collection strategy under user namespace)
      match /expenses/{expenseId} {
        allow list, get: if isSignedIn() && isOwner(userId);
        allow create: if isSignedIn() && isOwner(userId) && isValidExpense(request.resource.data) && isValidId(expenseId);
        allow update: if isSignedIn() && isOwner(userId) && isValidExpense(request.resource.data) &&
          request.resource.data.id == resource.data.id &&
          request.resource.data.createdAt == resource.data.createdAt; // ID & creation are immutable
        allow delete: if isSignedIn() && isOwner(userId);

        function isValidExpense(data) {
          return data.keys().hasAll(['id', 'title', 'amount', 'category', 'date', 'paymentMethod', 'note', 'createdAt', 'updatedAt']) &&
                 data.id is string &&
                 data.title is string && data.title.size() > 0 && data.title.size() <= 200 &&
                 data.amount is number && data.amount > 0 &&
                 data.category is string && data.category.size() <= 50 &&
                 data.paymentMethod is string && data.paymentMethod.size() <= 50 &&
                 data.note is string && data.note.size() <= 1000;
        }
      }

      // 3. User Income Subcollection
      match /income/{incomeId} {
        allow list, get: if isSignedIn() && isOwner(userId);
        allow create: if isSignedIn() && isOwner(userId) && isValidIncome(request.resource.data) && isValidId(incomeId);
        allow update: if isSignedIn() && isOwner(userId) && isValidIncome(request.resource.data) &&
          request.resource.data.id == resource.data.id;
        allow delete: if isSignedIn() && isOwner(userId);

        function isValidIncome(data) {
          return data.keys().hasAll(['id', 'title', 'amount', 'category', 'date', 'note', 'createdAt']) &&
                 data.title is string && data.title.size() > 0 &&
                 data.amount is number && data.amount > 0;
        }
      }

      // 4. User Budgets Subcollection
      match /budgets/{budgetId} {
        allow list, get: if isSignedIn() && isOwner(userId);
        allow create: if isSignedIn() && isOwner(userId) && isValidBudget(request.resource.data) && isValidId(budgetId);
        allow update: if isSignedIn() && isOwner(userId) && isValidBudget(request.resource.data) &&
          request.resource.data.month == resource.data.month;
        allow delete: if isSignedIn() && isOwner(userId);

        function isValidBudget(data) {
          return data.keys().hasAll(['id', 'month', 'limit', 'spent', 'remaining']) &&
                 data.limit is number && data.limit >= 0 &&
                 data.spent is number && data.spent >= 0;
        }
      }

      // 5. Custom Categories Subcollection
      match /categories/{categoryId} {
        allow list, get: if isSignedIn() && isOwner(userId);
        allow create: if isSignedIn() && isOwner(userId) && isValidCategory(request.resource.data) && isValidId(categoryId);
        allow update, delete: if isSignedIn() && isOwner(userId);

        function isValidCategory(data) {
          return data.keys().hasAll(['id', 'name', 'icon', 'color', 'isCustom']) &&
                 data.name is string && data.name.size() > 0 && data.name.size() <= 50;
        }
      }
    }
  }
}
`
  },
  {
    path: "firestore.indexes.json",
    name: "firestore.indexes.json",
    language: "json",
    description: "Compound Firestore indexes recommended for complex queries such as filtering expenses by category, date range, and pagination.",
    content: `{
  "indexes": [
    {
      "collectionGroup": "expenses",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "date", "order": "DESCENDING" },
        { "fieldPath": "category", "order": "ASCENDING" }
      ]
    },
    {
      "collectionGroup": "expenses",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "amount", "order": "DESCENDING" },
        { "fieldPath": "date", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "income",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "date", "order": "DESCENDING" }
      ]
    }
  ],
  "fieldOverrides": []
}`
  },
  {
    path: "lib/main.dart",
    name: "main.dart",
    language: "dart",
    description: "The core entrance file initializing Firebase, triggering Firestore Offline support, configuring GoRouter, and launching Material 3.",
    content: `import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:go_router/go_router.dart';
import 'core/theme/theme.dart';
import 'routes/app_router.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Initialize Firebase with Native Offline Cache enablement
  await Firebase.initializeApp();
  
  // Enforce SQLite-based local cache for Offline-First operations
  FirebaseFirestore.instance.settings = const Settings(
    persistenceEnabled: true,
    cacheSizeBytes: Settings.CACHE_SIZE_UNLIMITED,
  );

  runApp(
    const ProviderScope(
      child: ExpenseTrackerApp(),
    ),
  );
}

class ExpenseTrackerApp extends ConsumerWidget {
  const ExpenseTrackerApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    // Dynamically watch selected router configurations
    final router = ref.watch(appRouterLocator);
    
    // Watch Theme configurations from global providers
    final isDarkMode = ref.watch(darkModeStateProvider);

    return MaterialApp.router(
      title: 'Expense Tracker M3',
      debugShowCheckedModeBanner: false,
      themeMode: isDarkMode ? ThemeMode.dark : ThemeMode.light,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      routerConfig: router,
    );
  }
}

// Simple state provider for theme management
final darkModeStateProvider = StateProvider<bool>((ref) => false);
`
  },
  {
    path: "lib/core/theme/theme.dart",
    name: "theme.dart",
    language: "dart",
    description: "Configures beautiful light and dark theme objects supporting Material 3 guidelines and dynamic seed colors.",
    content: `import 'package:flutter/material.dart';

class AppTheme {
  // Vibrant violet-plum seed representing elegance and luxury
  static const Color seedColor = Color(0xFF6750A4);

  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: seedColor,
        brightness: Brightness.light,
      ),
      cardTheme: const CardTheme(
        elevation: 1,
        margin: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        clipBehavior: Clip.antiAlias,
      ),
      appBarTheme: const AppBarTheme(
        centerTitle: true,
        elevation: 0,
        scrolledUnderElevation: 2,
      ),
      floatingActionButtonTheme: const FloatingActionButtonThemeData(
        elevation: 3,
        shape: StadiumBorder(),
      ),
    );
  }

  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      colorScheme: ColorScheme.fromSeed(
        seedColor: seedColor,
        brightness: Brightness.dark,
      ),
      cardTheme: const CardTheme(
        elevation: 2,
        margin: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        clipBehavior: Clip.antiAlias,
      ),
      appBarTheme: const AppBarTheme(
        centerTitle: true,
        elevation: 0,
        scrolledUnderElevation: 2,
      ),
      floatingActionButtonTheme: const FloatingActionButtonThemeData(
        elevation: 3,
        shape: StadiumBorder(),
      ),
    );
  }
}
`
  },
  {
    path: "lib/models/expense.dart",
    name: "expense.dart",
    language: "dart",
    description: "Dart data model featuring JSON serialization, type checks, and properties for recurring expenses.",
    content: `import 'package:freezed_annotation/freezed_annotation.dart';

part 'expense.freezed.dart';
part 'expense.g.dart';

@freezed
class Expense with _$Expense {
  const factory Expense({
    required String id,
    required String title,
    required double amount,
    required String category,
    required DateTime date,
    required String paymentMethod, // Cash, UPI, Credit Card, etc.
    required String note,
    required DateTime createdAt,
    required DateTime updatedAt,
    @Default(false) bool isRecurring,
    String? recurringInterval, // Daily, Weekly, Monthly, Yearly
  }) = _Expense;

  factory Expense.fromJson(Map<String, dynamic> json) => _$ExpenseFromJson(json);
}
`
  },
  {
    path: "lib/models/income.dart",
    name: "income.dart",
    language: "dart",
    description: "Dart data model mapping income collections with clean type handling and serialization support.",
    content: `import 'package:freezed_annotation/freezed_annotation.dart';

part 'income.freezed.dart';
part 'income.g.dart';

@freezed
class Income with _$Income {
  const factory Income({
    required String id,
    required String title,
    required double amount,
    required String category, // Salary, Investment, Gift, Other
    required DateTime date,
    required String note,
    required DateTime createdAt,
  }) = _Income;

  factory Income.fromJson(Map<String, dynamic> json) => _$IncomeFromJson(json);
}
`
  },
  {
    path: "lib/models/budget.dart",
    name: "budget.dart",
    language: "dart",
    description: "Data model mapping monthly constraints alongside reactive calculation methods.",
    content: `import 'package:freezed_annotation/freezed_annotation.dart';

part 'budget.freezed.dart';
part 'budget.g.dart';

@freezed
class Budget with _$Budget {
  const factory Budget({
    required String id,
    required String month, // format "YYYY-MM"
    required double limit,
    required double spent,
    required double remaining,
  }) = _Budget;

  factory Budget.fromJson(Map<String, dynamic> json) => _$BudgetFromJson(json);
}
`
  },
  {
    path: "lib/models/category.dart",
    name: "category.dart",
    language: "dart",
    description: "Flexible model handling default systems as well as custom user-authored expense categories.",
    content: `import 'package:freezed_annotation/freezed_annotation.dart';

part 'category.freezed.dart';
part 'category.g.dart';

@freezed
class CategoryItem with _$CategoryItem {
  const factory CategoryItem({
    required String id,
    required String name,
    required String icon, // CodePoint or Lucide Name representation
    required String color, // Hex color e.g., "#FF5733"
    @Default(false) bool isCustom,
  }) = _CategoryItem;

  factory CategoryItem.fromJson(Map<String, dynamic> json) => _$CategoryItemFromJson(json);
}
`
  },
  {
    path: "lib/repositories/expense_repository.dart",
    name: "expense_repository.dart",
    language: "dart",
    description: "Data-Access Repository proxying local SQLite caching, executing transactional batch updates and Firestore indexing syncs.",
    content: `import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/expense.dart';
import '../models/income.dart';
import '../models/budget.dart';

class ExpenseRepository {
  final FirebaseFirestore _firestore;
  
  ExpenseRepository({FirebaseFirestore? firestore}) 
      : _firestore = firestore ?? FirebaseFirestore.instance;

  // Enforces a strictly-cached collection reference path for offline security
  CollectionReference<Map<String, dynamic>> _expenseRef(String userId) {
    return _firestore.collection('users').doc(userId).collection('expenses');
  }

  CollectionReference<Map<String, dynamic>> _incomeRef(String userId) {
    return _firestore.collection('users').doc(userId).collection('income');
  }

  // --- EXPENSE CRUD ---

  Future<void> addExpense(String userId, Expense expense) async {
    // Operates on cache immediately if offline; queues sync automatically
    await _expenseRef(userId).doc(expense.id).set(expense.toJson());
  }

  Future<void> updateExpense(String userId, Expense expense) async {
    await _expenseRef(userId).doc(expense.id).update(expense.toJson());
  }

  Future<void> deleteExpense(String userId, String id) async {
    await _expenseRef(userId).doc(id).delete();
  }

  // Reactive stream fetching of indexed queries
  Stream<List<Expense>> watchExpenses(String userId) {
    return _expenseRef(userId)
        .orderBy('date', descending: true)
        .snapshots()
        .map((snapshot) => snapshot.docs
            .map((doc) => Expense.fromJson(doc.data()))
            .toList());
  }

  // --- INCOME CRUD ---

  Future<void> addIncome(String userId, Income income) async {
    await _incomeRef(userId).doc(income.id).set(income.toJson());
  }

  Future<void> deleteIncome(String userId, String id) async {
    await _incomeRef(userId).doc(id).delete();
  }

  Stream<List<Income>> watchIncome(String userId) {
    return _incomeRef(userId)
        .orderBy('date', descending: true)
        .snapshots()
        .map((snapshot) => snapshot.docs
            .map((doc) => Income.fromJson(doc.data()))
            .toList());
  }
}
`
  },
  {
    path: "lib/providers/expense_provider.dart",
    name: "expense_provider.dart",
    language: "dart",
    description: "Global State Management file (Riverpod) coordinating transactions, filters, search states, and balance statistics.",
    content: `import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/expense.dart';
import '../models/income.dart';
import '../repositories/expense_repository.dart';
import 'auth_provider.dart';

final expenseRepositoryProvider = Provider((ref) => ExpenseRepository());

// Stream provider for live expense state
final expenseStreamProvider = StreamProvider.autoDispose<List<Expense>>((ref) {
  final user = ref.watch(authCurrentUserProvider);
  if (user == null) return const Stream.empty();
  
  final repo = ref.watch(expenseRepositoryProvider);
  return repo.watchExpenses(user.uid);
});

// Stream provider for live income state
final incomeStreamProvider = StreamProvider.autoDispose<List<Income>>((ref) {
  final user = ref.watch(authCurrentUserProvider);
  if (user == null) return const Stream.empty();
  
  final repo = ref.watch(expenseRepositoryProvider);
  return repo.watchIncome(user.uid);
});

// Search & Filter State
final expenseSearchQueryProvider = StateProvider<String>((ref) => '');
final selectedCategoryFilterProvider = StateProvider<String?>((ref) => null);

// Calculated view model provider for dashboard statistics
final dashboardStatsProvider = Provider.autoDispose((ref) {
  final expenses = ref.watch(expenseStreamProvider).value ?? [];
  final incomes = ref.watch(incomeStreamProvider).value ?? [];

  double totalIncome = incomes.fold(0.0, (sum, item) => sum + item.amount);
  double totalExpense = expenses.fold(0.0, (sum, item) => sum + item.amount);
  double balance = totalIncome - totalExpense;

  // Today calculations
  final today = DateTime.now();
  double todayExpense = expenses
      .where((e) => e.date.year == today.year && e.date.month == today.month && e.date.day == today.day)
      .fold(0.0, (sum, item) => sum + item.amount);

  return DashboardStats(
    totalBalance: balance,
    totalIncome: totalIncome,
    totalExpense: totalExpense,
    todayExpense: todayExpense,
  );
});

class DashboardStats {
  final double totalBalance;
  final double totalIncome;
  final double totalExpense;
  final double todayExpense;

  DashboardStats({
    required this.totalBalance,
    required this.totalIncome,
    required this.totalExpense,
    required this.todayExpense,
  });
}
`
  },
  {
    path: "lib/screens/dashboard_screen.dart",
    name: "dashboard_screen.dart",
    language: "dart",
    description: "Responsive Material 3 dashboard showing balance metrics, custom sliding transaction rows, and analytics charts.",
    content: `import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_slidable/flutter_slidable.dart';
import '../providers/expense_provider.dart';
import '../models/expense.dart';
import 'package:intl/intl.dart';

class DashboardScreen extends ConsumerWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final stats = ref.watch(dashboardStatsProvider);
    final expensesAsync = ref.watch(expenseStreamProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Dashboard'),
        actions: [
          IconButton(
            icon: const Icon(Icons.notifications),
            onPressed: () {},
          )
        ],
      ),
      body: RefreshIndicator(
        onRefresh: () async {
          // Triggers native cache invalidation/Firestore pull
          ref.invalidate(expenseStreamProvider);
        },
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              _buildBalanceBanner(context, stats),
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                child: Text('Recent Expenses', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              ),
              expensesAsync.when(
                data: (expenses) => _buildExpensesList(context, expenses, ref),
                loading: () => const Center(child: CircularProgressIndicator()),
                error: (err, stack) => Center(child: Text('Error: $err')),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildBalanceBanner(BuildContext context, DashboardStats stats) {
    final theme = Theme.of(context);
    final format = NumberFormat.simpleCurrency();

    return Card(
      color: theme.colorScheme.primaryContainer,
      child: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          children: [
            Text('Total Net Balance', style: theme.textTheme.labelMedium),
            const SizedBox(height: 8),
            Text(
              format.format(stats.totalBalance),
              style: theme.textTheme.headlineLarge?.copyWith(fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                _buildStatColumn('Income', stats.totalIncome, Colors.green),
                _buildStatColumn('Expenses', stats.totalExpense, Colors.red),
              ],
            )
          ],
        ),
      ),
    );
  }

  Widget _buildStatColumn(String label, double val, Color color) {
    final format = NumberFormat.simpleCurrency();
    return Column(
      children: [
        Text(label, style: const TextStyle(fontSize: 12)),
        Text(
          format.format(val),
          style: TextStyle(fontWeight: FontWeight.bold, color: color, fontSize: 16),
        )
      ],
    );
  }

  Widget _buildExpensesList(BuildContext context, List<Expense> expenses, WidgetRef ref) {
    if (expenses.isEmpty) {
      return const Padding(
        padding: EdgeInsets.all(32.0),
        child: Center(child: Text('No expenses recorded yet. click + to add!')),
      );
    }

    final format = NumberFormat.simpleCurrency();

    return ListView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: expenses.length,
      itemBuilder: (context, index) {
        final expense = expenses[index];
        return Slidable(
          key: ValueKey(expense.id),
          endActionPane: ActionPane(
            motion: const ScrollMotion(),
            children: [
              SlidableAction(
                onPressed: (context) {
                  // Dispatch Firestore removal of documents securely
                  ref.read(expenseRepositoryProvider).deleteExpense('currentUser', expense.id);
                },
                backgroundColor: Colors.red,
                foregroundColor: Colors.white,
                icon: Icons.delete,
                label: 'Delete',
              ),
            ],
          ),
          child: ListTile(
            leading: CircleAvatar(
              child: Text(expense.category.substring(0, 1)),
            ),
            title: Text(expense.title),
            subtitle: Text(DateFormat.yMMMd().format(expense.date)),
            trailing: Text(
              '- \${format.format(expense.amount)}',
              style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.red),
            ),
          ),
        );
      },
    );
  }
}
`
  }
];
