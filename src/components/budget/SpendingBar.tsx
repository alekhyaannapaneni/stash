
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

import { StashTheme } from '../../constants/theme';
import { useBudget } from '../../context/BudgetContext';
import { formatCurrency } from '../../utils/currency';

export default function SpendingBar() {
    const {
        availableBalance,
        totalExpenses,
        spendingAllowance,
        remainingPercentage,
    } = useBudget();

    const progress = useSharedValue(remainingPercentage);

    const isOverBudget = availableBalance < 0;

    useEffect(() => {
        progress.value = withTiming(remainingPercentage, {
            duration: 450,
            easing: Easing.out(Easing.cubic),
        });
    }, [remainingPercentage, progress]);

    const animatedStyle = useAnimatedStyle(() => ({
        width: `${progress.value}%` as `${number}%`,
    }));

    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                Available to spend
            </Text>

            <Text
                style={[
                    styles.balance,
                    isOverBudget && styles.negativeBalance,
                ]}
                accessibilityLiveRegion="polite"
            >
                {formatCurrency(availableBalance)}
            </Text>

            <View
                style={styles.track}
                accessibilityRole="progressbar"
                accessibilityLabel="Remaining spending allowance"
                accessibilityValue={{
                    min: 0,
                    max: 100,
                    now: Math.round(remainingPercentage),
                }}
            >
                <Animated.View
                    style={[styles.fill, animatedStyle]}
                />
            </View>

            <View style={styles.summary}>
                <Text style={styles.summaryText}>
                    {formatCurrency(totalExpenses)} spent
                </Text>

                <Text style={styles.summaryText}>
                    {formatCurrency(spendingAllowance)} allowance
                </Text>
            </View>

            {isOverBudget && (
                <Text style={styles.warning}>
                    Over budget by{' '}
                    {formatCurrency(Math.abs(availableBalance))}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: StashTheme.spacing.xl,
    },

    label: {
        fontSize: StashTheme.typography.secondary,
        color: StashTheme.colors.textSecondary,
        fontWeight: '500',
    },

    balance: {
        fontSize: StashTheme.typography.balance,
        color: StashTheme.colors.primary,
        fontWeight: '600',
        letterSpacing: -1.5,
        fontVariant: ['tabular-nums'],
        marginTop: StashTheme.spacing.xs,
        marginBottom: StashTheme.spacing.xl,
    },

    negativeBalance: {
        color: StashTheme.colors.destructive,
    },

    track: {
        height: StashTheme.layout.spendingBarHeight,
        backgroundColor: StashTheme.colors.surface,
        borderRadius: StashTheme.radius.full,
        overflow: 'hidden',
    },

    fill: {
        height: '100%',
        backgroundColor: StashTheme.colors.secondary,
        borderRadius: StashTheme.radius.full,
    },

    summary: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: StashTheme.spacing.sm,
        marginTop: StashTheme.spacing.sm,
    },

    summaryText: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.textSecondary,
        fontVariant: ['tabular-nums'],
    },

    warning: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.destructive,
        marginTop: StashTheme.spacing.md,
    },
});
