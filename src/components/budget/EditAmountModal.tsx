
import { useEffect, useState } from 'react';

import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { StashTheme } from '../../constants/theme';
import { useBudget } from '../../context/BudgetContext';

import {
    formatAmountForInput,
    parseCurrency,
} from '../../utils/currency';

export type EditableField = 'income' | 'savingsGoal';

interface EditAmountModalProps {
    field: EditableField | null;
    onClose: () => void;
}

export default function EditAmountModal({
    field,
    onClose,
}: EditAmountModalProps) {
    const {
        budget,
        updateIncome,
        updateSavingsGoal,
    } = useBudget();

    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');

    const isIncome = field === 'income';

    const title = isIncome
        ? 'Edit income'
        : 'Edit savings goal';

    const label = isIncome
        ? 'Monthly income'
        : 'Savings goal';

    useEffect(() => {
        if (field !== null) {
            const currentAmount = field === 'income'
                ? budget.income
                : budget.savingsGoal;

            setAmount(formatAmountForInput(currentAmount));
            setError('');
        }
    }, [field, budget.income, budget.savingsGoal]);

    function handleSave() {
        if (field === null) {
            return;
        }

        const cents = parseCurrency(amount);

        if (cents === null) {
            setError('Please enter a valid amount.');
            return;
        }

        if (isIncome && cents < budget.savingsGoal) {
            setError(
                'Income cannot be lower than your savings goal.'
            );
            return;
        }

        if (!isIncome && cents > budget.income) {
            setError(
                'Savings goal cannot exceed your monthly income.'
            );
            return;
        }

        const success = isIncome
            ? updateIncome(cents)
            : updateSavingsGoal(cents);

        if (success) {
            onClose();
        } else {
            setError('Unable to save this amount.');
        }
    }

    return (
        <Modal
            visible={field !== null}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                style={styles.overlay}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : undefined
                }
            >
                <Pressable
                    style={styles.backdrop}
                    onPress={onClose}
                    accessibilityLabel="Dismiss editor"
                />

                <View
                    style={styles.sheet}
                    accessibilityViewIsModal
                >
                    <View style={styles.handle} />

                    <View style={styles.header}>
                        <Pressable
                            onPress={onClose}
                            style={styles.headerButton}
                            accessibilityRole="button"
                        >
                            <Text style={styles.cancelText}>
                                Cancel
                            </Text>
                        </Pressable>

                        <Text style={styles.title}>
                            {title}
                        </Text>

                        <Pressable
                            onPress={handleSave}
                            style={[
                                styles.headerButton,
                                styles.saveButton,
                            ]}
                            accessibilityRole="button"
                        >
                            <Text style={styles.saveText}>
                                Save
                            </Text>
                        </Pressable>
                    </View>

                    <Text style={styles.label}>
                        {label}
                    </Text>

                    <View style={styles.inputRow}>
                        <Text style={styles.currencySymbol}>
                            $
                        </Text>

                        <TextInput
                            style={styles.input}
                            value={amount}
                            onChangeText={value => {
                                setAmount(value);
                                setError('');
                            }}
                            keyboardType="decimal-pad"
                            placeholder="0.00"
                            placeholderTextColor={
                                StashTheme.colors.inactive
                            }
                            selectionColor={
                                StashTheme.colors.sage
                            }
                            selectTextOnFocus
                            returnKeyType="done"
                            onSubmitEditing={handleSave}
                            accessibilityLabel={label}
                        />
                    </View>

                    {error !== '' && (
                        <Text
                            style={styles.error}
                            accessibilityLiveRegion="polite"
                        >
                            {error}
                        </Text>
                    )}
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },

    backdrop: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
    },

    sheet: {
        width: '100%',
        maxWidth: StashTheme.layout.maxContentWidth,
        backgroundColor: StashTheme.colors.modal,
        borderTopLeftRadius: StashTheme.radius.large,
        borderTopRightRadius: StashTheme.radius.large,
        paddingHorizontal: StashTheme.spacing.xl,
        paddingTop: StashTheme.spacing.sm,
        paddingBottom: StashTheme.spacing.xxxl,
    },

    handle: {
        width: 36,
        height: 4,
        borderRadius: StashTheme.radius.full,
        backgroundColor: StashTheme.colors.separator,
        alignSelf: 'center',
        marginBottom: StashTheme.spacing.lg,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: StashTheme.spacing.xxl,
        gap: StashTheme.spacing.sm,
    },

    headerButton: {
        minWidth: 60,
        minHeight: 44,
        justifyContent: 'center',
    },

    saveButton: {
        alignItems: 'flex-end',
    },

    title: {
        flex: 1,
        textAlign: 'center',
        fontSize: StashTheme.typography.body,
        fontWeight: '600',
        color: StashTheme.colors.primary,
    },

    cancelText: {
        fontSize: StashTheme.typography.secondary,
        color: StashTheme.colors.secondary,
    },

    saveText: {
        fontSize: StashTheme.typography.secondary,
        fontWeight: '600',
        color: StashTheme.colors.primary,
    },

    label: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.textSecondary,
        marginBottom: StashTheme.spacing.sm,
    },

    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: StashTheme.colors.separator,
        paddingBottom: StashTheme.spacing.md,
    },

    currencySymbol: {
        fontSize: StashTheme.typography.largeTitle,
        color: StashTheme.colors.primary,
        fontWeight: '500',
        marginRight: StashTheme.spacing.sm,
    },

    input: {
        flex: 1,
        fontSize: StashTheme.typography.largeTitle,
        fontWeight: '500',
        color: StashTheme.colors.primary,
        fontVariant: ['tabular-nums'],
        paddingVertical: StashTheme.spacing.sm,
    },

    error: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.destructive,
        marginTop: StashTheme.spacing.md,
    },
});
