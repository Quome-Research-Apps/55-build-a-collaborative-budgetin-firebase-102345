"use client";

import { useState } from "react";
import type { Category, Transaction } from "@/types";
import {
  ShoppingCart,
  Film,
  Zap,
  Car,
  HeartPulse,
  Landmark,
  PiggyBank,
} from "lucide-react";
import DashboardHeader from "@/components/dashboard/header";
import BudgetOverview from "@/components/dashboard/budget-overview";
import SpendingTrends from "@/components/dashboard/spending-trends";
import TransactionList from "@/components/dashboard/transaction-list";
import AiInsights from "@/components/dashboard/ai-insights";
import { ExpenseDialog } from "@/components/dashboard/expense-dialog";
import { BudgetDialog } from "@/components/dashboard/budget-dialog";

const initialCategories: Category[] = [
  { id: "cat-1", name: "Groceries", budget: 500, icon: ShoppingCart, color: "hsl(var(--chart-1))" },
  { id: "cat-2", name: "Entertainment", budget: 150, icon: Film, color: "hsl(var(--chart-2))" },
  { id: "cat-3", name: "Utilities", budget: 200, icon: Zap, color: "hsl(var(--chart-3))" },
  { id: "cat-4", name: "Transport", budget: 100, icon: Car, color: "hsl(var(--chart-4))" },
  { id: "cat-5", name: "Health", budget: 120, icon: HeartPulse, color: "hsl(var(--chart-5))" },
];

const initialTransactions: Transaction[] = [
    { id: "txn-1", categoryId: "cat-1", amount: 75.50, date: new Date(2024, 5, 2), description: "Weekly Groceries" },
    { id: "txn-2", categoryId: "cat-2", amount: 42.00, date: new Date(2024, 5, 3), description: "Movie tickets" },
    { id: "txn-3", categoryId: "cat-3", amount: 110.00, date: new Date(2024, 5, 1), description: "Electricity Bill" },
    { id: "txn-4", categoryId: "cat-1", amount: 35.20, date: new Date(2024, 5, 5), description: "Snacks and drinks" },
    { id: "txn-5", categoryId: "cat-4", amount: 50.00, date: new Date(2024, 5, 4), description: "Gasoline" },
    { id: "txn-6", categoryId: "cat-5", amount: 25.00, date: new Date(2024, 5, 6), description: "Pharmacy" },
];


export default function Home() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  const [isExpenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [isBudgetDialogOpen, setBudgetDialogOpen] = useState(false);

  const handleAddTransaction = (newTransactionData: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...newTransactionData,
      id: `txn-${Date.now()}`,
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const handleUpdateBudgets = (updatedCategories: Category[]) => {
    setCategories(updatedCategories);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <DashboardHeader
        onAddExpense={() => setExpenseDialogOpen(true)}
        onEditBudget={() => setBudgetDialogOpen(true)}
      />

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid auto-rows-max items-start gap-6 md:grid-cols-2 lg:grid-cols-4">
          <BudgetOverview categories={categories} transactions={transactions} className="lg:col-span-2" />
          <SpendingTrends categories={categories} transactions={transactions} className="lg:col-span-2" />
          <TransactionList transactions={transactions} categories={categories} className="md:col-span-2 lg:col-span-4" />
          <AiInsights transactions={transactions} categories={categories} className="md:col-span-2 lg:col-span-4" />
        </div>
      </main>

      <ExpenseDialog
        isOpen={isExpenseDialogOpen}
        setIsOpen={setExpenseDialogOpen}
        categories={categories}
        onAddTransaction={handleAddTransaction}
      />
      
      <BudgetDialog
        isOpen={isBudgetDialogOpen}
        setIsOpen={setBudgetDialogOpen}
        categories={categories}
        onUpdateBudgets={handleUpdateBudgets}
      />
    </div>
  );
}
