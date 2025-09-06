"use client";

import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart2 } from "lucide-react";
import type { Category, Transaction } from "@/types";

interface SpendingTrendsProps {
  categories: Category[];
  transactions: Transaction[];
  className?: string;
}

export default function SpendingTrends({ categories, transactions, className }: SpendingTrendsProps) {
  const data = useMemo(() => {
    return categories.map(category => {
      const total = transactions
        .filter(t => t.categoryId === category.id)
        .reduce((sum, t) => sum + t.amount, 0);
      return {
        name: category.name,
        value: total,
        fill: category.color,
      };
    }).filter(item => item.value > 0);
  }, [categories, transactions]);

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-primary" />
            <CardTitle>Spending Trends</CardTitle>
        </div>
        <CardDescription>Your spending distribution by category.</CardDescription>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <div className="w-full h-[250px]">
            <ResponsiveContainer>
              <PieChart>
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, "Spent"]}
                />
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                    const RADIAN = Math.PI / 180;
                    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);

                    return (
                        <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="12px" fontWeight="bold">
                            {`${(percent * 100).toFixed(0)}%`}
                        </text>
                    );
                }}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} stroke={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
            <div className="w-full h-[250px] flex items-center justify-center text-muted-foreground">
                <p>No spending data available to display trends.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
