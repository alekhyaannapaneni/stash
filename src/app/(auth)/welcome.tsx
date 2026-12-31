import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { StashTheme } from '../../constants/theme';

export default function WelcomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.branding}>
                    <Image
                        source={require('../../../assets/images/stash-icon.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />

                    <Text style={styles.title}>stash</Text>

                    <Text style={styles.subtitle}>
                        Make room for what matters.
                    </Text>
                </View>

                <View style={styles.actions}>
                    <Pressable
                        style={({ pressed }) => [
                            styles.primaryButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.primaryText}>
                            Create an account
                        </Text>
                    </Pressable>

                    <Pressable
                        style={({ pressed }) => [
                            styles.secondaryButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.secondaryText}>
                            Log in
                        </Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: StashTheme.colors.background,
        alignItems: 'center',
    },

    content: {
        flex: 1,
        width: '100%',
        maxWidth: 440,
        paddingHorizontal: 24,
        paddingVertical: 32,
    },

    branding: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    logo: {
        width: 180,
        height: 180,
    },

    title: {
        fontSize: 48,
        fontWeight: '700',
        letterSpacing: -2,
        color: StashTheme.colors.primary,
    },

    subtitle: {
        fontSize: 16,
        color: StashTheme.colors.textSecondary,
        textAlign: 'center',
        marginTop: 12,
    },

    actions: {
        gap: 12,
        paddingBottom: 16,
    },

    primaryButton: {
        backgroundColor: StashTheme.colors.primary,
        borderRadius: 14,
        minHeight: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },

    primaryText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },

    secondaryButton: {
        borderWidth: 1,
        borderColor: StashTheme.colors.primary,
        borderRadius: 14,
        minHeight: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },

    secondaryText: {
        color: StashTheme.colors.primary,
        fontSize: 17,
        fontWeight: '600',
    },

    pressed: {
        opacity: 0.75,
    },
});