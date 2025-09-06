"use client";

import { useState } from "react";
import { Lightbulb, PiggyBank, AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getSpendingInsights, type SpendingInsightsOutput } from "@/ai/flows/ai-spending-insights";
import type { Category, Transaction } from "@/types";

interface AiInsightsProps {
  transactions: Transaction[];
  categories: Category[];
  className?: string;
}

export default function AiInsights({ transactions, categories, className }: AiInsightsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [insights, setInsights] = useState<SpendingInsightsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setError(null);
    setInsights(null);
    try {
      const transactionHistory = transactions
        .map(t => {
          const categoryName = categories.find(c => c.id === t.categoryId)?.name || "Uncategorized";
          return `${t.date.toLocaleDateString()}: ${t.description} (${categoryName}) - $${t.amount.toFixed(2)}`;
        })
        .join("\n");

      const budget = categories
        .map(c => `${c.name}: $${c.budget.toFixed(2)}`)
        .join("\n");

      const result = await getSpendingInsights({ transactionHistory, budget });
      setInsights(result);
    } catch (e) {
      console.error(e);
      setError("Failed to generate insights. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-primary" />
          <CardTitle>AI-Powered Spending Insights</CardTitle>
        </div>
        <CardDescription>
          Get personalized insights and suggestions based on your spending habits.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center space-y-4">
          {!insights && !isLoading && (
            <Button onClick={handleGenerateInsights} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Insights"
              )}
            </Button>
          )}

          {isLoading && (
            <div className="flex flex-col items-center text-center text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-2" />
                <p>Analyzing your financial data...</p>
                <p className="text-sm">This may take a moment.</p>
            </div>
          )}

          {error && <p className="text-destructive">{error}</p>}
          
          {insights && (
            <div className="w-full text-left">
              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Lightbulb className="w-4 h-4"/>
                      Spending Habits
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="prose prose-sm max-w-none">
                    {insights.insights}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <PiggyBank className="w-4 h-4"/>
                      Savings Suggestions
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="prose prose-sm max-w-none">
                    {insights.savingsSuggestions}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4"/>
                      Budget Overruns
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="prose prose-sm max-w-none">
                    {insights.budgetOverruns}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
               <Button onClick={handleGenerateInsights} disabled={isLoading} variant="outline" size="sm" className="mt-4">
                {isLoading ? 'Regenerating...' : 'Regenerate Insights'}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
