
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from 'react';

import type {
    Expense,
    MonthlyBudget,
    SavingsRecord,
} from '../types/budget';

import {
    getAvailableBalance,
    getRemainingPercentage,
    getSpendingAllowance,
    getTotalExpenses,
    isValidExpense,
    isValidSavingsGoal,
} from '../utils/budget';

interface BudgetContextType {
    budget: MonthlyBudget;
    savingsRecords: SavingsRecord[];

    totalExpenses: number;
    spendingAllowance: number;
    availableBalance: number;
    remainingPercentage: number;
    totalSavings: number;

    updateIncome: (amount: number) => boolean;
    updateSavingsGoal: (amount: number) => boolean;
    addExpense: (name: string, amount: number) => boolean;
    deleteExpense: (id: string) => void;
}

const BudgetContext = createContext<BudgetContextType | undefined>(
    undefined
);

function createInitialBudget(): MonthlyBudget {
    const now = new Date();

    return {
        id: `${now.getFullYear()}-${now.getMonth() + 1}`,
        month: now.getMonth() + 1,
        year: now.getFullYear(),
        income: 0,
        savingsGoal: 0,
        expenses: [],
    };
}

export function BudgetProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [budget, setBudget] = useState<MonthlyBudget>(
        createInitialBudget
    );

    const [savingsRecords] = useState<SavingsRecord[]>([]);

    const totalExpenses = getTotalExpenses(budget);
    const spendingAllowance = getSpendingAllowance(budget);
    const availableBalance = getAvailableBalance(budget);
    const remainingPercentage = getRemainingPercentage(budget);

    const totalSavings = savingsRecords.reduce(
        (total, record) => total + record.amount,
        0
    );

    function updateIncome(amount: number): boolean {
        if (!isValidSavingsGoal(amount, budget.savingsGoal)) {
            return false;
        }

        setBudget(previous => ({
            ...previous,
            income: amount,
        }));

        return true;
    }

    function updateSavingsGoal(amount: number): boolean {
        if (!isValidSavingsGoal(budget.income, amount)) {
            return false;
        }

        setBudget(previous => ({
            ...previous,
            savingsGoal: amount,
        }));

        return true;
    }

    function addExpense(name: string, amount: number): boolean {
        if (!isValidExpense(name, amount)) {
            return false;
        }

        const expense: Expense = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            name: name.trim(),
            amount,
            date: new Date().toISOString(),
        };

        setBudget(previous => ({
            ...previous,
            expenses: [...previous.expenses, expense],
        }));

        return true;
    }

    function deleteExpense(id: string): void {
        setBudget(previous => ({
            ...previous,
            expenses: previous.expenses.filter(
                expense => expense.id !== id
            ),
        }));
    }

    return (
        <BudgetContext.Provider
            value={{
                budget,
                savingsRecords,
                totalExpenses,
                spendingAllowance,
                availableBalance,
                remainingPercentage,
                totalSavings,
                updateIncome,
                updateSavingsGoal,
                addExpense,
                deleteExpense,
            }}
        >
            {children}
        </BudgetContext.Provider>
    );
}

export function useBudget(): BudgetContextType {
    const context = useContext(BudgetContext);

    if (!context) {
        throw new Error(
            'useBudget must be used within a BudgetProvider'
        );
    }

    return context;
}
