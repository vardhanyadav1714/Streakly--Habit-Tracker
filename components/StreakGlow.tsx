import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

interface StreakGlowProps {
    color: string;
    size: number;
}

export const StreakGlow: React.FC<StreakGlowProps> = ({ color, size }) => {
    const pulse = useSharedValue(0.4);

    useEffect(() => {
        pulse.value = withRepeat(
            withTiming(1, { duration: 1500 }),
            -1, // infinite
            true // reverse
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: size * 1.5,
            height: size * 1.5,
            borderRadius: size,
            backgroundColor: color,
            opacity: interpolate(pulse.value, [0.4, 1], [0.1, 0.4]),
            transform: [{ scale: pulse.value }],
        };
    });

    return <Animated.View style={[styles.glow, animatedStyle]} />;
};

const styles = StyleSheet.create({
    glow: {
        position: 'absolute',
        alignSelf: 'center',
        zIndex: -1,
    },
});
