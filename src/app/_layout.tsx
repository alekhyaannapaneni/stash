
import { Stack } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import OpeningAnimation from '../components/branding/OpeningAnimation';
import { StashTheme } from '../constants/theme';
import { BudgetProvider } from '../context/BudgetContext';

export default function RootLayout() {
    const [isMounted, setIsMounted] = useState(false);
    const [showOpening, setShowOpening] = useState(true);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleOpeningFinish = useCallback(() => {
        setShowOpening(false);
    }, []);

    if (!isMounted) {
        return <View style={styles.container} />;
    }

    if (showOpening) {
        return (
            <View style={styles.container}>
                <OpeningAnimation
                    onFinish={handleOpeningFinish}
                />
            </View>
        );
    }

    return (
        <BudgetProvider>
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: {
                        backgroundColor:
                            StashTheme.colors.background,
                    },
                }}
            >
                <Stack.Screen name="(tabs)" />
            </Stack>
        </BudgetProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: StashTheme.colors.background,
    },
});
