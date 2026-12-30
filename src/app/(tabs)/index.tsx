
import { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { StashTheme } from '../../constants/theme';
import { useBudget } from '../../context/BudgetContext';

import AddExpenseModal from '../../components/budget/AddExpenseModal';
import EditableAmountRow from '../../components/budget/EditableAmountRow';
import EditAmountModal, {
    type EditableField,
} from '../../components/budget/EditAmountModal';
import SpendingBar from '../../components/budget/SpendingBar';
import TransactionRow from '../../components/budget/TransactionRow';

export default function BudgetScreen() {
    const { budget } = useBudget();

    const [editingField, setEditingField] =
        useState<EditableField | null>(null);

    const [showAddExpense, setShowAddExpense] =
        useState(false);

    const monthLabel = new Date(
        budget.year,
        budget.month - 1,
        1
    ).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    });

    const transactions = [...budget.expenses].reverse();

    return (
        <SafeAreaView
            style={styles.screen}
            edges={['top', 'left', 'right']}
        >
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.content}>
                    {/* Top navigation */}
                    <View style={styles.topBar}>
                        <View style={styles.monthSelector}>
                            <Text style={styles.monthLabel}>
                                {monthLabel}
                            </Text>

                            <Svg
                                width={16}
                                height={16}
                                viewBox="0 0 24 24"
                            >
                                <Path
                                    d="M6 9 L12 15 L18 9"
                                    stroke={StashTheme.colors.muted}
                                    strokeWidth={1.8}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                            </Svg>
                        </View>

                        <View style={styles.accountIcon}>
                            <Svg
                                width={28}
                                height={28}
                                viewBox="0 0 24 24"
                            >
                                <Circle
                                    cx={12}
                                    cy={12}
                                    r={10}
                                    stroke={StashTheme.colors.primary}
                                    strokeWidth={1.5}
                                    fill="none"
                                />

                                <Circle
                                    cx={12}
                                    cy={9}
                                    r={3}
                                    stroke={StashTheme.colors.primary}
                                    strokeWidth={1.5}
                                    fill="none"
                                />

                                <Path
                                    d="M5.5 19 C6 12.5 18 12.5 18.5 19"
                                    stroke={StashTheme.colors.primary}
                                    strokeWidth={1.5}
                                    strokeLinecap="round"
                                    fill="none"
                                />
                            </Svg>
                        </View>
                    </View>

                    {/* Page title */}
                    <Text style={styles.title}>
                        Budget
                    </Text>

                    {/* Available balance and spending bar */}
                    <View style={styles.balanceSection}>
                        <SpendingBar />
                    </View>

                    {/* Editable budget settings */}
                    <View style={styles.budgetSettings}>
                        <EditableAmountRow
                            label="Monthly income"
                            amount={budget.income}
                            onPress={() =>
                                setEditingField('income')
                            }
                        />

                        <EditableAmountRow
                            label="Savings goal"
                            amount={budget.savingsGoal}
                            onPress={() =>
                                setEditingField('savingsGoal')
                            }
                        />
                    </View>

                    {/* Transaction history */}
                    <View style={styles.transactionSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>
                                Transactions
                            </Text>

                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel="Add expense"
                                hitSlop={8}
                                onPress={() =>
                                    setShowAddExpense(true)
                                }
                                style={({ pressed }) => [
                                    styles.addButton,
                                    pressed && styles.pressed,
                                ]}
                            >
                                <Svg
                                    width={22}
                                    height={22}
                                    viewBox="0 0 24 24"
                                >
                                    <Path
                                        d="M12 5 V19 M5 12 H19"
                                        stroke={StashTheme.colors.background}
                                        strokeWidth={1.8}
                                        strokeLinecap="round"
                                    />
                                </Svg>
                            </Pressable>
                        </View>

                        {transactions.length === 0 ? (
                            <View style={styles.emptyState}>
                                <Svg
                                    width={36}
                                    height={36}
                                    viewBox="0 0 24 24"
                                >
                                    <Path
                                        d="M5 3 L8 5 L12 3 L16 5
                                           L19 3 V21 L16 19
                                           L12 21 L8 19 L5 21 Z
                                           M9 9 H15 M9 13 H15"
                                        stroke={StashTheme.colors.sage}
                                        strokeWidth={1.4}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        fill="none"
                                    />
                                </Svg>

                                <Text style={styles.emptyTitle}>
                                    No transactions yet
                                </Text>

                                <Text style={styles.emptyDescription}>
                                    Add your first expense to
                                    start tracking your spending.
                                </Text>
                            </View>
                        ) : (
                            transactions.map(expense => (
                                <TransactionRow
                                    key={expense.id}
                                    expense={expense}
                                />
                            ))
                        )}
                    </View>
                </View>
            </ScrollView>

            {/* Editing sheets */}
            <EditAmountModal
                field={editingField}
                onClose={() => setEditingField(null)}
            />

            <AddExpenseModal
                visible={showAddExpense}
                onClose={() => setShowAddExpense(false)}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: StashTheme.colors.background,
    },

    scrollView: {
        flex: 1,
    },

    scrollContent: {
        flexGrow: 1,
        alignItems: 'center',
    },

    content: {
        width: '100%',
        maxWidth: StashTheme.layout.maxContentWidth,
        paddingHorizontal: StashTheme.layout.screenPadding,
        paddingTop: StashTheme.spacing.lg,
        paddingBottom: StashTheme.spacing.xxxl,
    },

    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: StashTheme.spacing.lg,
    },

    monthSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: StashTheme.spacing.sm,
    },

    monthLabel: {
        fontSize: StashTheme.typography.secondary,
        fontWeight: '500',
        color: StashTheme.colors.muted,
    },

    accountIcon: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
    },

    title: {
        fontSize: StashTheme.typography.largeTitle,
        fontWeight: '700',
        color: StashTheme.colors.primary,
        letterSpacing: -1,
    },

    balanceSection: {
        marginTop: StashTheme.spacing.xxl,
    },

    budgetSettings: {
        marginTop: StashTheme.spacing.xxl,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: StashTheme.colors.separator,
    },

    transactionSection: {
        marginTop: StashTheme.spacing.xxl,
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: StashTheme.spacing.md,
    },

    sectionTitle: {
        fontSize: StashTheme.typography.sectionTitle,
        fontWeight: '600',
        color: StashTheme.colors.primary,
    },

    addButton: {
        width: 36,
        height: 36,
        borderRadius: StashTheme.radius.full,
        backgroundColor: StashTheme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },

    pressed: {
        opacity: 0.7,
    },

    emptyState: {
        alignItems: 'center',
        paddingVertical: StashTheme.spacing.xxxl,
        gap: StashTheme.spacing.md,
    },

    emptyTitle: {
        fontSize: StashTheme.typography.body,
        fontWeight: '500',
        color: StashTheme.colors.primary,
    },

    emptyDescription: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 20,
        maxWidth: 240,
    },
});
