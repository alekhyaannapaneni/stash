
export interface Expense {
    id: string;
    name: string;
    amount: number;
    date: string;
}

export interface MonthlyBudget {
    id: string;
    month: number;
    year: number;
    income: number;
    savingsGoal: number;
    expenses: Expense[];
}

export interface SavingsRecord {
    id: string;
    month: number;
    year: number;
    amount: number;
}
