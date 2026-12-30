
import { StyleSheet, Text, View } from 'react-native';

import Svg, {
    Circle,
    Line,
    Path,
    Text as SvgText,
} from 'react-native-svg';

import { StashTheme } from '../../constants/theme';
import { useBudget } from '../../context/BudgetContext';
import { formatCurrency } from '../../utils/currency';

const CHART_WIDTH = 320;
const CHART_HEIGHT = 200;

const PADDING = {
    top: 20,
    bottom: 32,
    left: 65,
    right: 16,
};

const PLOT_WIDTH =
    CHART_WIDTH - PADDING.left - PADDING.right;

const PLOT_HEIGHT =
    CHART_HEIGHT - PADDING.top - PADDING.bottom;

export default function SavingsChart() {
    const { savingsRecords, totalSavings } = useBudget();

    const sortedRecords = [...savingsRecords].sort(
        (a, b) =>
            a.year - b.year || a.month - b.month
    );

    const monthlyTotals = new Map<
        string,
        { month: number; year: number; amount: number }
    >();

    sortedRecords.forEach(record => {
        const key = `${record.year}-${record.month}`;

        const existing = monthlyTotals.get(key);

        monthlyTotals.set(key, {
            month: record.month,
            year: record.year,
            amount: (existing?.amount ?? 0) + record.amount,
        });
    });

    let accumulated = 0;

    const chartData = Array.from(monthlyTotals.values()).map(
        record => {
            accumulated += record.amount;

            return {
                month: record.month,
                year: record.year,
                total: accumulated,
            };
        }
    );

    const maxSavings = Math.max(
        100,
        ...chartData.map(record => record.total)
    );

    const points = chartData.map((record, index) => {
        const x =
            PADDING.left +
            (chartData.length === 1
                ? PLOT_WIDTH / 2
                : (index / (chartData.length - 1)) *
                  PLOT_WIDTH);

        const y =
            PADDING.top +
            PLOT_HEIGHT -
            (record.total / maxSavings) * PLOT_HEIGHT;

        return {
            ...record,
            x,
            y,
        };
    });

    const linePath = points
        .map((point, index) =>
            `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
        )
        .join(' ');

    const gridLevels = [0, 0.25, 0.5, 0.75, 1];

    const labelInterval = Math.max(
        1,
        Math.ceil(points.length / 4)
    );

    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                Total savings
            </Text>

            <Text style={styles.balance}>
                {formatCurrency(totalSavings)}
            </Text>

            {points.length === 0 ? (
                <View style={styles.emptyState}>
                    <Svg
                        width={48}
                        height={48}
                        viewBox="0 0 24 24"
                    >
                        <Path
                            d="M3 3 V21 H21 M6 16 L11 11 L15 14 L21 7
                               M16 7 H21 V12"
                            stroke={StashTheme.colors.sage}
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                        />
                    </Svg>

                    <Text style={styles.emptyTitle}>
                        Your savings journey starts here
                    </Text>

                    <Text style={styles.emptyDescription}>
                        Your growth will appear here once
                        you have recorded savings.
                    </Text>
                </View>
            ) : (
                <View
                    style={styles.chartContainer}
                    accessible
                    accessibilityLabel={
                        `Savings growth chart. Total savings: ${
                            formatCurrency(totalSavings)
                        }`
                    }
                >
                    <Svg
                        width="100%"
                        height={CHART_HEIGHT}
                        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                    >
                        {gridLevels.map(level => {
                            const y =
                                PADDING.top +
                                PLOT_HEIGHT * (1 - level);

                            return (
                                <Line
                                    key={level}
                                    x1={PADDING.left}
                                    y1={y}
                                    x2={
                                        CHART_WIDTH -
                                        PADDING.right
                                    }
                                    y2={y}
                                    stroke={
                                        StashTheme.colors.separator
                                    }
                                    strokeWidth={0.8}
                                    strokeDasharray="4 4"
                                />
                            );
                        })}

                        {gridLevels.map(level => {
                            const y =
                                PADDING.top +
                                PLOT_HEIGHT * (1 - level);

                            return (
                                <SvgText
                                    key={level}
                                    x={PADDING.left - 10}
                                    y={y + 4}
                                    fontSize={10}
                                    textAnchor="end"
                                    fill={
                                        StashTheme.colors.textSecondary
                                    }
                                >
                                    {formatCurrency(
                                        Math.round(maxSavings * level)
                                    )}
                                </SvgText>
                            );
                        })}

                        <Path
                            d={linePath}
                            stroke={StashTheme.colors.primary}
                            strokeWidth={2.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                        />

                        {points.map((point, index) => (
                            <Circle
                                key={index}
                                cx={point.x}
                                cy={point.y}
                                r={3.5}
                                fill={StashTheme.colors.primary}
                                stroke={StashTheme.colors.background}
                                strokeWidth={1.5}
                            />
                        ))}

                        {points
                            .filter(
                                (_, index) =>
                                    index % labelInterval === 0
                            )
                            .map(point => (
                                <SvgText
                                    key={`${point.year}-${point.month}`}
                                    x={point.x}
                                    y={CHART_HEIGHT - 8}
                                    fontSize={10}
                                    textAnchor="middle"
                                    fill={
                                        StashTheme.colors.textSecondary
                                    }
                                >
                                    {new Date(
                                        point.year,
                                        point.month - 1,
                                        1
                                    ).toLocaleDateString('en-US', {
                                        month: 'short',
                                        year: '2-digit',
                                    })}
                                </SvgText>
                            ))}
                    </Svg>
                </View>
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
        fontWeight: '600',
        color: StashTheme.colors.primary,
        letterSpacing: -1.5,
        fontVariant: ['tabular-nums'],
        marginTop: StashTheme.spacing.xs,
        marginBottom: StashTheme.spacing.xl,
    },

    chartContainer: {
        width: '100%',
        marginTop: StashTheme.spacing.md,
    },

    emptyState: {
        minHeight: 200,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: StashTheme.spacing.xl,
        gap: StashTheme.spacing.md,
    },

    emptyTitle: {
        fontSize: StashTheme.typography.body,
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
