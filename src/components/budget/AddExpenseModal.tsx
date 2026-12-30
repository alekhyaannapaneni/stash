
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
import { parseCurrency } from '../../utils/currency';

interface AddExpenseModalProps {
    visible: boolean;
    onClose: () => void;
}

export default function AddExpenseModal({
    visible,
    onClose,
}: AddExpenseModalProps) {
    const { addExpense } = useBudget();

    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (visible) {
            setName('');
            setAmount('');
            setError('');
        }
    }, [visible]);

    function handleAddExpense() {
        if (name.trim().length === 0) {
            setError('Please enter an expense name.');
            return;
        }

        const cents = parseCurrency(amount);

        if (cents === null || cents <= 0) {
            setError('Please enter an amount greater than zero.');
            return;
        }

        const success = addExpense(name, cents);

        if (success) {
            onClose();
        } else {
            setError('Unable to add this expense.');
        }
    }

    return (
        <Modal
            visible={visible}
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
                    accessibilityLabel="Dismiss expense editor"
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
                            Add expense
                        </Text>

                        <Pressable
                            onPress={handleAddExpense}
                            style={[
                                styles.headerButton,
                                styles.addButton,
                            ]}
                            accessibilityRole="button"
                        >
                            <Text style={styles.addText}>
                                Add
                            </Text>
                        </Pressable>
                    </View>

                    <Text style={styles.label}>
                        Expense name
                    </Text>

                    <TextInput
                        style={styles.nameInput}
                        value={name}
                        onChangeText={value => {
                            setName(value);
                            setError('');
                        }}
                        placeholder="e.g. Coffee"
                        placeholderTextColor={
                            StashTheme.colors.inactive
                        }
                        selectionColor={
                            StashTheme.colors.sage
                        }
                        autoCapitalize="sentences"
                        accessibilityLabel="Expense name"
                    />

                    <Text style={styles.label}>
                        Amount
                    </Text>

                    <View style={styles.amountRow}>
                        <Text style={styles.currencySymbol}>
                            $
                        </Text>

                        <TextInput
                            style={styles.amountInput}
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
                            returnKeyType="done"
                            onSubmitEditing={handleAddExpense}
                            accessibilityLabel="Expense amount"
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

    addButton: {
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

    addText: {
        fontSize: StashTheme.typography.secondary,
        fontWeight: '600',
        color: StashTheme.colors.primary,
    },

    label: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.textSecondary,
        marginBottom: StashTheme.spacing.sm,
    },

    nameInput: {
        fontSize: StashTheme.typography.body,
        color: StashTheme.colors.primary,
        paddingVertical: StashTheme.spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: StashTheme.colors.separator,
        marginBottom: StashTheme.spacing.xl,
    },

    amountRow: {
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

    amountInput: {
        flex: 1,
        fontSize: StashTheme.typography.largeTitle,
        color: StashTheme.colors.primary,
        fontWeight: '500',
        fontVariant: ['tabular-nums'],
        paddingVertical: StashTheme.spacing.sm,
    },

    error: {
        fontSize: StashTheme.typography.caption,
        color: StashTheme.colors.destructive,
        marginTop: StashTheme.spacing.md,
    },
});
