"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { Category } from "@/types";

interface BudgetDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  categories: Category[];
  onUpdateBudgets: (updatedCategories: Category[]) => void;
}

export function BudgetDialog({ isOpen, setIsOpen, categories, onUpdateBudgets }: BudgetDialogProps) {
  const [localCategories, setLocalCategories] = useState<Category[]>(categories);
  const { toast } = useToast();

  useEffect(() => {
    setLocalCategories(categories);
  }, [categories, isOpen]);

  const handleBudgetChange = (categoryId: string, value: string) => {
    const newAmount = parseFloat(value) || 0;
    setLocalCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId ? { ...cat, budget: newAmount } : cat
      )
    );
  };

  const handleSubmit = () => {
    onUpdateBudgets(localCategories);
    toast({
      title: "Success!",
      description: "Your budgets have been updated.",
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Budget Settings</DialogTitle>
          <DialogDescription>
            Set and adjust your monthly budget for each category.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto pr-2">
          {localCategories.map(category => (
            <div key={category.id} className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor={`budget-${category.id}`} className="text-right col-span-1 flex items-center justify-end gap-2">
                <category.icon className="w-4 h-4" />
                {category.name}
              </Label>
              <Input
                id={`budget-${category.id}`}
                type="number"
                value={category.budget}
                onChange={(e) => handleBudgetChange(category.id, e.target.value)}
                className="col-span-3"
                placeholder="e.g., 500"
              />
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button type="submit" onClick={handleSubmit}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
