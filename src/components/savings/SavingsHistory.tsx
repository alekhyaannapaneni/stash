
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { StashTheme } from '../../constants/theme';
import { useBudget } from '../../context/BudgetContext';
import { formatCurrency } from '../../utils/currency';

function formatMonth(month: number, year: number): string {
    return new Date(year, month - 1, 1).toLocaleDateString(
        'en-US',
        {
            month: 'long',
            year: 'numeric',
        }
    );
}

export default function SavingsHistory() {
    const { savingsRecords } = useBudget();

    const monthlyTotals = new Map<
        string,
        {
            month: number;
            year: number;
            amount: number;
        }
    >();

    savingsRecords.forEach(record => {
        const key = `${record.year}-${record.month}`;
        const existing = monthlyTotals.get(key);

        monthlyTotals.set(key, {
            month: record.month,
            year: record.year,
            amount: (existing?.amount ?? 0) + record.amount,
        });
    });

    const sortedRecords = Array.from(
        monthlyTotals.values()
    ).sort(
        (a, b) =>
            b.year - a.year || b.month - a.month
    );

    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>
                Savings history
            </Text>

            {sortedRecords.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyTitle}>
                        No savings recorded yet
                    </Text>

                    <Text style={styles.emptyDescription}>
                        Your monthly savings will appear here
                        as you build your stash.
                    </Text>
                </View>
            ) : (
                sortedRecords.map(record => (
                    <View
                        key={`${record.year}-${record.month}`}
                        style={styles.row}
                    >
                        <View style={styles.iconContainer}>
                            <Svg
                                width={22}
                                height={22}
                                viewBox="0 0 24 24"
                            >
                                <Path
                                    d="M12 19 V5 M6 11 L12 5 L18 11"
                                    stroke={
                                        StashTheme.colors.secondary
                                    }
                                    strokeWidth={1.8}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                            </Svg>
                        </View>

                        <View style={styles.details}>
                            <Text style={styles.month}>
                                {formatMonth(
                                    record.month,
                                    record.year
                                )}
                            </Text>

                            <Text style={styles.description}>
                                Monthly savings
                            </Text>
                        </View>

                        <Text style={styles.amount}>
                            +{formatCurrency(record.amount)}
                        </Text>
                    </View>
                ))
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: StashTheme.spacing.lg,
    },

    sectionTitle: {
        fontSize: StashTheme.typography.sectionTitle,
        fontWeight: '600',
        color: StashTheme.colors.primary,
        marginBottom: StashTheme.spacing.md,
    },

    row: {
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

    month: {
        fontSize: StashTheme.typography.body,
        fontWeight: '500',
        color: StashTheme.colors.text,
    },

    description: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.textSecondary,
    },

    amount: {
        fontSize: StashTheme.typography.body,
        fontWeight: '500',
        color: StashTheme.colors.secondary,
        fontVariant: ['tabular-nums'],
    },

    emptyState: {
        paddingVertical: StashTheme.spacing.xxl,
        alignItems: 'center',
        gap: StashTheme.spacing.sm,
    },

    emptyTitle: {
        fontSize: StashTheme.typography.secondary,
        fontWeight: '500',
        color: StashTheme.colors.primary,
        textAlign: 'center',
    },

    emptyDescription: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.textSecondary,
        textAlign: 'center',
        lineHeight: 20,
    },
});
