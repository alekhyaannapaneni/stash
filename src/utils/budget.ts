
import type { MonthlyBudget } from '../types/budget';

export function getTotalExpenses(budget: MonthlyBudget): number {
    return budget.expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );
}

export function getSpendingAllowance(budget: MonthlyBudget): number {
    return budget.income - budget.savingsGoal;
}

export function getAvailableBalance(budget: MonthlyBudget): number {
    return getSpendingAllowance(budget) - getTotalExpenses(budget);
}

export function getRemainingPercentage(budget: MonthlyBudget): number {
    const allowance = getSpendingAllowance(budget);

    if (allowance <= 0) {
        return 0;
    }

    const remaining = getAvailableBalance(budget);

    return Math.max(0, Math.min(100, (remaining / allowance) * 100));
}

export function isValidAmount(amount: number): boolean {
    return Number.isSafeInteger(amount) && amount >= 0;
}

export function isValidExpense(name: string, amount: number): boolean {
    return name.trim().length > 0
        && isValidAmount(amount)
        && amount > 0;
}

export function isValidSavingsGoal(
    income: number,
    savingsGoal: number
): boolean {
    return isValidAmount(income)
        && isValidAmount(savingsGoal)
        && savingsGoal <= income;
}

export function isOverBudget(budget: MonthlyBudget): boolean {
    return getAvailableBalance(budget) < 0;
}
