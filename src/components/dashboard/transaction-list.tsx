"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { List } from "lucide-react";
import type { Category, Transaction } from "@/types";
import { format } from "date-fns";

interface TransactionListProps {
  transactions: Transaction[];
  categories: Category[];
  className?: string;
}

export default function TransactionList({ transactions, categories, className }: TransactionListProps) {
  const getCategory = (categoryId: string) => {
    return categories.find(c => c.id === categoryId);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center gap-2">
            <List className="w-6 h-6 text-primary" />
            <CardTitle>Recent Transactions</CardTitle>
        </div>
        <CardDescription>A log of your recent spending activities.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length > 0 ? (
                transactions.slice(0, 10).map(transaction => {
                const category = getCategory(transaction.categoryId);
                return (
                    <TableRow key={transaction.id}>
                    <TableCell>
                        {category ? (
                        <div className="flex items-center gap-2 font-medium">
                            <category.icon className="w-4 h-4" style={{ color: category.color }} />
                            {category.name}
                        </div>
                        ) : (
                        "Uncategorized"
                        )}
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{format(transaction.date, "MMM d, yyyy")}</TableCell>
                    <TableCell className="text-right font-semibold">${transaction.amount.toFixed(2)}</TableCell>
                    </TableRow>
                );
                })
            ) : (
                <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">No transactions yet.</TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
