
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { StashTheme } from '../../constants/theme';
import { formatCurrency } from '../../utils/currency';

interface EditableAmountRowProps {
    label: string;
    amount: number;
    onPress: () => void;
}

export default function EditableAmountRow({
    label,
    amount,
    onPress,
}: EditableAmountRowProps) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`Edit ${label}, ${formatCurrency(amount)}`}
            style={({ pressed }) => [
                styles.container,
                pressed && styles.pressed,
            ]}
        >
            <Text style={styles.label}>
                {label}
            </Text>

            <View style={styles.trailingContent}>
                <Text style={styles.amount}>
                    {formatCurrency(amount)}
                </Text>

                <Svg
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                >
                    <Path
                        d="M9 6 L15 12 L9 18"
                        stroke={StashTheme.colors.inactive}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                    />
                </Svg>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        minHeight: StashTheme.layout.rowMinHeight,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: StashTheme.spacing.md,
        gap: StashTheme.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: StashTheme.colors.separator,
    },

    pressed: {
        opacity: 0.55,
    },

    label: {
        flex: 1,
        fontSize: StashTheme.typography.body,
        color: StashTheme.colors.text,
        fontWeight: '400',
    },

    trailingContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: StashTheme.spacing.sm,
    },

    amount: {
        fontSize: StashTheme.typography.body,
        color: StashTheme.colors.primary,
        fontWeight: '500',
        fontVariant: ['tabular-nums'],
    },
});
