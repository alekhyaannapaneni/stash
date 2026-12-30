import { useEffect } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import Svg, {
    ClipPath,
    Defs,
    G,
    Rect,
} from 'react-native-svg';

import Animated, {
    Easing,
    Extrapolation,
    cancelAnimation,
    interpolate,
    useAnimatedProps,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

import { CoinArtwork } from './Coin';
import { HandBack, HandFront } from './Hand';
import { PiggyBankArtwork, PiggyBankShadow } from './PiggyBank';
import { SparklesArtwork } from './Sparkles';

const AnimatedG = Animated.createAnimatedComponent(G);

const DURATION = 2200;

type OpeningAnimationProps = {
    onFinish?: () => void;
};

export default function OpeningAnimation({
    onFinish,
}: OpeningAnimationProps) {
    const { width } = useWindowDimensions();

    const size = Math.min(width * 0.94, 340);

    const progress = useSharedValue(0);

    // Start the animation when the component mounts.
    useEffect(() => {
        progress.value = 0;

        const startTimer = setTimeout(() => {
            progress.value = withTiming(1, {
                duration: DURATION,
                easing: Easing.linear,
            });
        }, 200);

        const finishTimer = setTimeout(() => {
            onFinish?.();
        }, 200 + DURATION + 300);

        return () => {
            clearTimeout(startTimer);
            clearTimeout(finishTimer);
            cancelAnimation(progress);
        };
    }, [progress, onFinish]);

    // Hand movement
    const handProps = useAnimatedProps(() => {
        const p = progress.value;

        const approach = Easing.out(Easing.cubic)(
            interpolate(p, [0, 0.34], [0, 1], Extrapolation.CLAMP)
        );

        const retreat = Easing.inOut(Easing.cubic)(
            interpolate(p, [0.40, 0.75], [0, 1], Extrapolation.CLAMP)
        );

        const x = 40 * (1 - approach) + 95 * retreat;
        const y = -65 * (1 - approach) - 85 * retreat;

        const opacity = interpolate(
            p,
            [0, 0.10, 0.40, 0.75],
            [0, 1, 1, 0],
            Extrapolation.CLAMP
        );

        return {
            transform: `translate(${x}, ${y})`,
            opacity,
        };
    });

    // Coin movement
    const coinProps = useAnimatedProps(() => {
        const p = progress.value;

        const approach = Easing.out(Easing.cubic)(
            interpolate(p, [0, 0.34], [0, 1], Extrapolation.CLAMP)
        );

        const drop = Easing.in(Easing.quad)(
            interpolate(p, [0.40, 0.57], [0, 1], Extrapolation.CLAMP)
        );

        const x = 40 * (1 - approach);
        const y = -65 * (1 - approach) + 44 * drop;

        const opacity = interpolate(
            p,
            [0, 0.10],
            [0, 1],
            Extrapolation.CLAMP
        );

        return {
            transform: `translate(${x}, ${y})`,
            opacity,
        };
    });

    // Piggy bank bounce
    const pigProps = useAnimatedProps(() => {
        const p = progress.value;

        const scaleX = interpolate(
            p,
            [0, 0.55, 0.61, 0.70, 0.81, 1],
            [1, 1, 1.025, 0.99, 1, 1],
            Extrapolation.CLAMP
        );

        const scaleY = interpolate(
            p,
            [0, 0.55, 0.61, 0.70, 0.81, 1],
            [1, 1, 0.97, 1.02, 1, 1],
            Extrapolation.CLAMP
        );

        const bounce = interpolate(
            p,
            [0, 0.61, 0.70, 0.81, 1],
            [0, 0, -3, 0, 0],
            Extrapolation.CLAMP
        );

        return {
            transform:
                `translate(150, ${263 + bounce}) ` +
                `scale(${scaleX}, ${scaleY}) ` +
                `translate(-150, -263)`,
        };
    });

    // Sparkle appearance
    const sparkleProps = useAnimatedProps(() => {
        const p = progress.value;

        const opacity = interpolate(
            p,
            [0, 0.56, 0.69, 1],
            [0, 0, 1, 1],
            Extrapolation.CLAMP
        );

        const scale = interpolate(
            p,
            [0, 0.56, 0.69, 0.84, 1],
            [0, 0, 1.08, 1, 1],
            Extrapolation.CLAMP
        );

        return {
            opacity,
            transform:
                `translate(170, 120) ` +
                `scale(${scale}) ` +
                `translate(-170, -120)`,
        };
    });

    return (
        <View style={styles.container}>
            <Svg
                width={size}
                height={size * (290 / 340)}
                viewBox="-20 0 340 290"
            >
                <Defs>
                    {/* Hide the coin once it enters the slot */}
                    <ClipPath id="coinClip">
                        <Rect
                            x={-100}
                            y={-100}
                            width={600}
                            height={257}
                        />
                    </ClipPath>
                </Defs>

                {/* Stationary ground shadow */}
                <PiggyBankShadow />

                {/* Animated piggy bank */}
                <AnimatedG animatedProps={pigProps}>
                    <PiggyBankArtwork />
                </AnimatedG>

                {/* Back of the hand */}
                <AnimatedG animatedProps={handProps}>
                    <HandBack />
                </AnimatedG>

                {/* Independently animated coin */}
                <G clipPath="url(#coinClip)">
                    <AnimatedG animatedProps={coinProps}>
                        <CoinArtwork />
                    </AnimatedG>
                </G>

                {/* Thumb in front of the coin */}
                <AnimatedG animatedProps={handProps}>
                    <HandFront />
                </AnimatedG>

                {/* Celebration sparkles */}
                <AnimatedG animatedProps={sparkleProps}>
                    <SparklesArtwork />
                </AnimatedG>
            </Svg>

            {/* Stationary wordmark */}
            <Text style={styles.wordmark}>stash</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F7EF',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },

    wordmark: {
        fontSize: 46,
        fontWeight: '700',
        letterSpacing: -2,
        color: '#294C3B',
        marginTop: 4,
    },
});