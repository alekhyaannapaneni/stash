
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { StashTheme } from '../../constants/theme';

interface TabIconProps {
    color: string;
    size: number;
}

function WalletIcon({ color, size }: TabIconProps) {
    return (
        <Svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
        >
            <Path
                d="M20 8 V6 A2 2 0 0 0 18 4 H5
                   A2 2 0 0 0 3 6 V18
                   A2 2 0 0 0 5 20 H19
                   A2 2 0 0 0 21 18 V16"
                stroke={color}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />

            <Path
                d="M21 8 H16 A4 4 0 0 0 16 16
                   H21 Z"
                stroke={color}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />

            <Path
                d="M16 12 H16.1"
                stroke={color}
                strokeWidth={2.5}
                strokeLinecap="round"
            />
        </Svg>
    );
}

function SavingsIcon({ color, size }: TabIconProps) {
    return (
        <Svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
        >
            <Path
                d="M3 17 L9 11 L13 15 L21 5
                   M15 5 H21 V11"
                stroke={color}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />
        </Svg>
    );
}

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                tabBarShowLabel: true,

                tabBarActiveTintColor:
                    StashTheme.colors.primary,

                tabBarInactiveTintColor:
                    StashTheme.colors.inactive,

                tabBarLabelPosition: 'below-icon',

                tabBarStyle: styles.tabBar,

                tabBarLabelStyle: styles.label,

                tabBarItemStyle: styles.item,

                sceneStyle: styles.scene,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Budget',

                    tabBarLabel: 'Budget',

                    tabBarIcon: ({ focused }) => (
                        <WalletIcon
                            color={
                                focused
                                    ? StashTheme.colors.primary
                                    : StashTheme.colors.inactive
                            }
                            size={StashTheme.icons.navigation}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="savings"
                options={{
                    title: 'Savings',

                    tabBarLabel: 'Savings',

                    tabBarIcon: ({ focused }) => (
                        <SavingsIcon
                            color={
                                focused
                                    ? StashTheme.colors.primary
                                    : StashTheme.colors.inactive
                            }
                            size={StashTheme.icons.navigation}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: StashTheme.colors.background,
        borderTopColor: StashTheme.colors.separator,
        borderTopWidth: StyleSheet.hairlineWidth,
        height: 76,
        paddingTop: 8,
        paddingBottom: 8,
        elevation: 0,
        shadowOpacity: 0,
    },

    label: {
        fontSize: 12,
        fontWeight: '500',
        marginTop: 4,
    },

    item: {
        paddingVertical: 0,
    },

    scene: {
        backgroundColor: StashTheme.colors.background,
    },
});
