import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSequence,
    withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const PARTICLE_COUNT = 20;

const Particle = ({ delay, color, onFinished }: { delay: number; color: string; onFinished: (id: number) => void; id: number }) => {
    const translateY = useSharedValue(height / 2);
    const translateX = useSharedValue(width / 2);
    const opacity = useSharedValue(1);
    const scale = useSharedValue(1);

    useEffect(() => {
        const randomX = Math.random() * width - width / 2;
        const randomY = Math.random() * -height;

        translateY.value = withDelay(
            delay,
            withSequence(
                withTiming(randomY, { duration: 1500 }),
                withTiming(randomY + 100, { duration: 500 })
            )
        );
        translateX.value = withDelay(delay, withTiming(randomX, { duration: 1500 }));
        opacity.value = withDelay(delay + 1000, withTiming(0, { duration: 1000 }));
        scale.value = withDelay(delay, withTiming(Math.random() * 2, { duration: 1500 }));
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { scale: scale.value },
        ],
        opacity: opacity.value,
        backgroundColor: color,
    }));

    return <Animated.View style={[styles.particle, animatedStyle]} />;
};

export const Confetti = ({ active, onFinished }: { active: boolean; onFinished: () => void }) => {
    if (!active) return null;

    const colors = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];

    return (
        <View style={styles.container} pointerEvents="none">
            {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
                <Particle
                    key={i}
                    id={i}
                    delay={Math.random() * 500}
                    color={colors[i % colors.length]}
                    onFinished={() => { }}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 999,
        justifyContent: 'center',
        alignItems: 'center',
    },
    particle: {
        width: 6,
        height: 12,
        position: 'absolute',
        borderRadius: 2,
    },
});
