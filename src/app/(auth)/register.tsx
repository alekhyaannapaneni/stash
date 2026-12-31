import { useRouter } from 'expo-router';
import { useState } from 'react';

import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { StashTheme } from '../../constants/theme';
import { supabase } from '../../lib/supabase';

export default function RegisterScreen() {
    const router = useRouter();

    const [fullName, setFullName] = useState('');
    const [contact, setContact] = useState('');
    const [password, setPassword] = useState('');

    const [method, setMethod] =
        useState<'email' | 'phone'>('email');

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleRegister() {
        if (loading) return;

        setError('');

        const name = fullName.trim();
        const contactValue = contact.trim();

        if (!name || name.length > 100) {
            setError('Please enter a valid name.');
            return;
        }

        if (
            method === 'email' &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue)
        ) {
            setError('Please enter a valid email address.');
            return;
        }

        if (
            method === 'phone' &&
            !/^\+[1-9]\d{7,14}$/.test(contactValue)
        ) {
            setError(
                'Include your country code, such as +1.'
            );
            return;
        }

        if (password.length < 8) {
            setError(
                'Your password must contain at least 8 characters.'
            );
            return;
        }

        setLoading(true);

        try {
            const options = {
                data: {
                    full_name: name,
                },
            };

            const { data, error: signUpError } =
                await supabase.auth.signUp(
                    method === 'email'
                        ? {
                            email: contactValue.toLowerCase(),
                            password,
                            options,
                        }
                        : {
                            phone: contactValue,
                            password,
                            options,
                        }
                );

            if (signUpError) {
                setError(signUpError.message);
                return;
            }

            if (data.session) {
                router.replace('/');
            } else {
                setError(
                    'Account request received. Verification is not connected yet.'
                );
            }
        } catch {
            setError(
                'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.keyboard}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : undefined
                }
            >
                <ScrollView
                    contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.content}>
                        <Pressable
                            onPress={() =>
                                router.replace('/welcome')
                            }
                        >
                            <Text style={styles.back}>
                                ‹ Back
                            </Text>
                        </Pressable>

                        <Text style={styles.title}>
                            Create an account
                        </Text>

                        <Text style={styles.subtitle}>
                            Your savings journey starts here.
                        </Text>

                        <View style={styles.form}>
                            <Text style={styles.label}>
                                Full name
                            </Text>

                            <TextInput
                                style={styles.input}
                                placeholder="Your name"
                                placeholderTextColor={
                                    StashTheme.colors.inactive
                                }
                                value={fullName}
                                onChangeText={setFullName}
                                autoComplete="name"
                                maxLength={100}
                            />

                            <View style={styles.selector}>
                                {(['email', 'phone'] as const).map(
                                    (item) => (
                                        <Pressable
                                            key={item}
                                            style={[
                                                styles.option,
                                                method === item &&
                                                    styles.selectedOption,
                                            ]}
                                            onPress={() => {
                                                setMethod(item);
                                                setContact('');
                                                setError('');
                                            }}
                                        >
                                            <Text
                                                style={[
                                                    styles.optionText,
                                                    method === item &&
                                                        styles.selectedText,
                                                ]}
                                            >
                                                {item === 'email'
                                                    ? 'Email'
                                                    : 'Phone'}
                                            </Text>
                                        </Pressable>
                                    )
                                )}
                            </View>

                            <Text style={styles.label}>
                                {method === 'email'
                                    ? 'Email address'
                                    : 'Phone number'}
                            </Text>

                            <TextInput
                                style={styles.input}
                                placeholder={
                                    method === 'email'
                                        ? 'you@example.com'
                                        : '+1 1234567890'
                                }
                                placeholderTextColor={
                                    StashTheme.colors.inactive
                                }
                                value={contact}
                                onChangeText={setContact}
                                autoCapitalize="none"
                                autoCorrect={false}
                                keyboardType={
                                    method === 'email'
                                        ? 'email-address'
                                        : 'phone-pad'
                                }
                                autoComplete={
                                    method === 'email'
                                        ? 'email'
                                        : 'tel'
                                }
                            />

                            <Text style={styles.label}>
                                Password
                            </Text>

                            <View style={styles.passwordRow}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="At least 8 characters"
                                    placeholderTextColor={
                                        StashTheme.colors.inactive
                                    }
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    autoComplete="new-password"
                                />

                                <Pressable
                                    onPress={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >
                                    <Text style={styles.showText}>
                                        {showPassword
                                            ? 'Hide'
                                            : 'Show'}
                                    </Text>
                                </Pressable>
                            </View>

                            {error ? (
                                <Text style={styles.error}>
                                    {error}
                                </Text>
                            ) : null}

                            <Pressable
                                disabled={loading}
                                onPress={handleRegister}
                                style={[
                                    styles.button,
                                    loading && styles.disabled,
                                ]}
                            >
                                {loading ? (
                                    <ActivityIndicator
                                        color="#FFFFFF"
                                    />
                                ) : (
                                    <Text style={styles.buttonText}>
                                        Continue
                                    </Text>
                                )}
                            </Pressable>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: StashTheme.colors.background,
    },

    keyboard: {
        flex: 1,
    },

    scroll: {
        flexGrow: 1,
        alignItems: 'center',
    },

    content: {
        width: '100%',
        maxWidth: 440,
        paddingHorizontal: 24,
        paddingVertical: 32,
    },

    back: {
        fontSize: 17,
        color: StashTheme.colors.primary,
        marginBottom: 32,
    },

    title: {
        fontSize: 34,
        fontWeight: '700',
        letterSpacing: -1,
        color: StashTheme.colors.primary,
    },

    subtitle: {
        fontSize: 16,
        color: StashTheme.colors.textSecondary,
        marginTop: 8,
    },

    form: {
        marginTop: 32,
        gap: 12,
    },

    label: {
        fontSize: 15,
        fontWeight: '600',
        color: StashTheme.colors.primary,
    },

    input: {
        minHeight: 56,
        borderWidth: 1,
        borderColor: StashTheme.colors.separator,
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: StashTheme.colors.text,
        backgroundColor: '#FFFFFF',
        marginBottom: 8,
    },

    selector: {
        flexDirection: 'row',
        backgroundColor: StashTheme.colors.surface,
        borderRadius: 12,
        padding: 4,
        marginVertical: 8,
    },

    option: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 9,
    },

    selectedOption: {
        backgroundColor: StashTheme.colors.primary,
    },

    optionText: {
        fontSize: 15,
        fontWeight: '600',
        color: StashTheme.colors.primary,
    },

    selectedText: {
        color: '#FFFFFF',
    },

    passwordRow: {
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 56,
        borderWidth: 1,
        borderColor: StashTheme.colors.separator,
        borderRadius: 12,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
    },

    passwordInput: {
        flex: 1,
        minWidth: 0,
        minHeight: 56,
        fontSize: 16,
        color: StashTheme.colors.text,
    },

    showText: {
        fontSize: 14,
        fontWeight: '600',
        color: StashTheme.colors.secondary,
        paddingLeft: 12,
    },

    error: {
        fontSize: 14,
        color: StashTheme.colors.destructive,
        marginTop: 4,
    },

    button: {
        minHeight: 56,
        backgroundColor: StashTheme.colors.primary,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
    },

    buttonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },

    disabled: {
        opacity: 0.6,
    },
});