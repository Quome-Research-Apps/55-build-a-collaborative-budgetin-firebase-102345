"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { DollarSign } from "lucide-react";
import type { Category, Transaction } from "@/types";

interface BudgetOverviewProps {
  categories: Category[];
  transactions: Transaction[];
  className?: string;
}

export default function BudgetOverview({ categories, transactions, className }: BudgetOverviewProps) {
  const calculateSpending = (categoryId: string) => {
    return transactions
      .filter(t => t.categoryId === categoryId)
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const totalBudget = categories.reduce((sum, c) => sum + c.budget, 0);
  const totalSpending = transactions.reduce((sum, t) => sum + t.amount, 0);
  const overallProgress = totalBudget > 0 ? (totalSpending / totalBudget) * 100 : 0;

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-primary" />
            <CardTitle>Budget Overview</CardTitle>
        </div>
        <CardDescription>Your spending progress across categories.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {categories.map(category => {
          const spent = calculateSpending(category.id);
          const progress = category.budget > 0 ? (spent / category.budget) * 100 : 0;
          return (
            <div key={category.id} className="space-y-1">
              <div className="flex justify-between items-center text-sm font-medium">
                <div className="flex items-center gap-2">
                  <category.icon className="w-4 h-4 text-muted-foreground" />
                  <span>{category.name}</span>
                </div>
                <span className="text-muted-foreground">
                  ${spent.toFixed(2)} / <span className="font-bold text-foreground">${category.budget.toFixed(2)}</span>
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          );
        })}
        <div className="pt-4 border-t">
             <div className="space-y-1">
              <div className="flex justify-between items-center text-sm font-medium">
                <div className="flex items-center gap-2">
                  <span className="font-bold">Total</span>
                </div>
                <span className="text-muted-foreground">
                  ${totalSpending.toFixed(2)} / <span className="font-bold text-foreground">${totalBudget.toFixed(2)}</span>
                </span>
              </div>
              <Progress value={overallProgress} className="h-2" />
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
