
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import SavingsChart from '../../components/savings/SavingsChart';
import SavingsHistory from '../../components/savings/SavingsHistory';
import { StashTheme } from '../../constants/theme';

export default function SavingsScreen() {
    return (
        <SafeAreaView
            style={styles.screen}
            edges={['top', 'left', 'right']}
        >
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.content}>
                    {/* Top navigation */}
                    <View style={styles.topBar}>
                        <View style={styles.accountIcon}>
                            <Svg
                                width={28}
                                height={28}
                                viewBox="0 0 24 24"
                            >
                                <Circle
                                    cx={12}
                                    cy={12}
                                    r={10}
                                    stroke={StashTheme.colors.primary}
                                    strokeWidth={1.5}
                                    fill="none"
                                />

                                <Circle
                                    cx={12}
                                    cy={9}
                                    r={3}
                                    stroke={StashTheme.colors.primary}
                                    strokeWidth={1.5}
                                    fill="none"
                                />

                                <Path
                                    d="M5.5 19 C6 12.5 18 12.5 18.5 19"
                                    stroke={StashTheme.colors.primary}
                                    strokeWidth={1.5}
                                    strokeLinecap="round"
                                    fill="none"
                                />
                            </Svg>
                        </View>
                    </View>

                    {/* Page title */}
                    <Text style={styles.title}>
                        Savings
                    </Text>

                    {/* Cumulative savings and growth chart */}
                    <View style={styles.chartSection}>
                        <SavingsChart />
                    </View>

                    {/* Monthly savings history */}
                    <View style={styles.historySection}>
                        <SavingsHistory />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: StashTheme.colors.background,
    },

    scrollView: {
        flex: 1,
    },

    scrollContent: {
        flexGrow: 1,
        alignItems: 'center',
    },

    content: {
        width: '100%',
        maxWidth: StashTheme.layout.maxContentWidth,
        paddingHorizontal: StashTheme.layout.screenPadding,
        paddingTop: StashTheme.spacing.lg,
        paddingBottom: StashTheme.spacing.xxxl,
    },

    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginBottom: StashTheme.spacing.lg,
    },

    accountIcon: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
    },

    title: {
        fontSize: StashTheme.typography.largeTitle,
        fontWeight: '700',
        color: StashTheme.colors.primary,
        letterSpacing: -1,
    },

    chartSection: {
        marginTop: StashTheme.spacing.xxl,
    },

    historySection: {
        marginTop: StashTheme.spacing.xl,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: StashTheme.colors.separator,
    },
});
