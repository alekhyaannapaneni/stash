
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { StashTheme } from '../../constants/theme';
import type { Expense } from '../../types/budget';
import { formatCurrency } from '../../utils/currency';

interface TransactionRowProps {
    expense: Expense;
}

function formatTransactionDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
    });
}

export default function TransactionRow({
    expense,
}: TransactionRowProps) {
    return (
        <View style={styles.container}>
            <View style={styles.iconContainer}>
                <Svg
                    width={22}
                    height={22}
                    viewBox="0 0 24 24"
                >
                    <Path
                        d="M5 3 L8 5 L12 3 L16 5 L19 3
                           V21 L16 19 L12 21 L8 19 L5 21 Z"
                        stroke={StashTheme.colors.secondary}
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                    />

                    <Path
                        d="M9 9 H15 M9 13 H15 M9 16 H12"
                        stroke={StashTheme.colors.secondary}
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        fill="none"
                    />
                </Svg>
            </View>

            <View style={styles.details}>
                <Text
                    style={styles.name}
                    numberOfLines={1}
                >
                    {expense.name}
                </Text>

                <Text style={styles.date}>
                    {formatTransactionDate(expense.date)}
                </Text>
            </View>

            <Text style={styles.amount}>
                −{formatCurrency(expense.amount)}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 68,
        paddingVertical: StashTheme.spacing.md,
        gap: StashTheme.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: StashTheme.colors.separator,
    },

    iconContainer: {
        width: 42,
        height: 42,
        borderRadius: StashTheme.radius.full,
        backgroundColor: StashTheme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },

    details: {
        flex: 1,
        minWidth: 0,
        gap: StashTheme.spacing.xs,
    },

    name: {
        fontSize: StashTheme.typography.body,
        fontWeight: '500',
        color: StashTheme.colors.text,
    },

    date: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.textSecondary,
    },

    amount: {
        fontSize: StashTheme.typography.body,
        fontWeight: '500',
        color: StashTheme.colors.primary,
        fontVariant: ['tabular-nums'],
    },
});
