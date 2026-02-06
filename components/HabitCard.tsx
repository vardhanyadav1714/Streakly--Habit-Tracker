import { CheckCircle2, Circle, Flame } from 'lucide-react-native';
import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';

import { BorderRadius, Shadows, Spacing } from '@/constants/theme';
import { Habit, calculateStreak } from '@/store/useHabitStore';
import { StreakGlow } from './StreakGlow';

interface HabitCardProps {
    habit: Habit;
    isCompleted: boolean;
    colors: any;
    onToggle: (id: string, currentlyCompleted: boolean) => void;
    onPress: (id: string) => void;
    index: number;
}

const HabitCardComponent: React.FC<HabitCardProps> = ({
    habit,
    isCompleted,
    colors,
    onToggle,
    onPress,
    index,
}) => {
    const { current } = calculateStreak(habit.completedDates);
    const showGlow = current >= 3 && !isCompleted;

    return (
        <Animated.View
            entering={FadeInDown.delay(index * 50)}
            layout={Layout.springify()}
        >
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onPress(habit.id)}
                style={[
                    styles.card,
                    {
                        backgroundColor: colors.surface,
                        borderColor: isCompleted ? habit.color + '40' : colors.border,
                        borderWidth: isCompleted ? 2 : 1,
                    },
                ]}
            >
                <View style={styles.cardContent}>
                    <View style={styles.iconWrapper}>
                        {showGlow && <StreakGlow color={habit.color} size={40} />}
                        <View style={[styles.iconBox, { backgroundColor: habit.color + '15' }]}>
                            <Text style={styles.emoji}>{habit.icon}</Text>
                        </View>
                    </View>

                    <View style={styles.textDetails}>
                        <Text
                            style={[
                                styles.name,
                                { color: colors.text },
                                isCompleted && styles.completedText,
                            ]}
                            numberOfLines={1}
                        >
                            {habit.name}
                        </Text>
                        <View style={styles.metaRow}>
                            <View style={styles.streakBadge}>
                                <Flame size={12} color={colors.streak} />
                                <Text style={[styles.streakCount, { color: colors.textSecondary }]}>
                                    {current} day streak
                                </Text>
                            </View>
                            {habit.category && (
                                <View style={[styles.tag, { backgroundColor: colors.background }]}>
                                    <Text style={[styles.tagText, { color: colors.textSecondary }]}>
                                        {habit.category}
                                    </Text>
                                </View>
                            )}
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    onPress={() => onToggle(habit.id, isCompleted)}
                    activeOpacity={0.6}
                    style={[
                        styles.checkCircle,
                        { backgroundColor: isCompleted ? habit.color : 'transparent' },
                    ]}
                >
                    {isCompleted ? (
                        <CheckCircle2 color="#FFF" size={26} />
                    ) : (
                        <Circle color={colors.border} size={30} strokeWidth={1.5} />
                    )}
                </TouchableOpacity>
            </TouchableOpacity>
        </Animated.View>
    );
};

export const HabitCard = memo(HabitCardComponent);

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.md,
        ...Shadows.light,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    iconBox: {
        width: 52,
        height: 52,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emoji: {
        fontSize: 24,
    },
    textDetails: {
        flex: 1,
    },
    name: {
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 4,
    },
    completedText: {
        textDecorationLine: 'line-through',
        opacity: 0.5,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    streakCount: {
        fontSize: 12,
        fontWeight: '600',
    },
    tag: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    tagText: {
        fontSize: 10,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    checkCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: Spacing.sm,
    },
});
