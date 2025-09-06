import type { LucideIcon } from "lucide-react";

export interface Category {
  id: string;
  name: string;
  budget: number;
  icon: LucideIcon;
  color: string;
}

export interface Transaction {
  id: string;
  categoryId: string;
  amount: number;
  date: Date;
  description: string;
}
