import { addDays, differenceInDays, format, isSameDay, parseISO, startOfWeek, subDays } from 'date-fns';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
    Calendar,
    ChevronLeft,
    Clock,
    Edit2,
    Flame,
    Timer,
    Trash2,
    TrendingUp,
    Trophy
} from 'lucide-react-native';
import React, { useMemo } from 'react';
import {
    Alert,
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { calculateStreak, useHabitStore } from '@/store/useHabitStore';

const { width } = Dimensions.get('window');

export default function HabitDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const habit = useHabitStore((state) => state.habits.find((h) => h.id === id));
    const deleteHabit = useHabitStore((state) => state.deleteHabit);

    if (!habit) return null;

    const { current, longest } = calculateStreak(habit.completedDates);

    const heatmapData = useMemo(() => {
        const today = new Date();
        const startOfGrid = subDays(startOfWeek(today), 28); // 5 weeks total

        return Array.from({ length: 35 }).map((_, i) => {
            const date = addDays(startOfGrid, i);
            const dateString = format(date, 'yyyy-MM-dd');
            return {
                date,
                dateString,
                isCompleted: habit.completedDates.includes(dateString),
                isScheduled: habit.frequency === 'daily' || habit.days.includes(date.getDay()),
                isToday: isSameDay(date, today),
            };
        });
    }, [habit]);

    const handleDelete = () => {
        Alert.alert(
            'Delete Habit',
            'Are you sure you want to delete this habit and all its progress?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteHabit(habit.id);
                        router.back();
                    }
                },
            ]
        );
    };

    const completionRate = useMemo(() => {
        if (habit.completedDates.length === 0) return 0;
        const daysSinceCreation = differenceInDays(new Date(), parseISO(habit.createdAt)) + 1;
        return Math.round((habit.completedDates.length / daysSinceCreation) * 100);
    }, [habit]);

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
                    <ChevronLeft size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: colors.text }]}>Habit Details</Text>
                <TouchableOpacity
                    onPress={() => router.push({ pathname: '/add-habit', params: { id: habit.id } })}
                    style={styles.iconButton}
                >
                    <Edit2 size={20} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.heroSection}>
                    <LinearGradient
                        colors={[habit.color + '30', 'transparent']}
                        style={styles.heroGlow}
                    />
                    <View style={[styles.mainIconContainer, { backgroundColor: colors.surface }]}>
                        <Text style={{ fontSize: 48 }}>{habit.icon}</Text>
                    </View>
                    <Text style={[styles.habitName, { color: colors.text }]}>{habit.name}</Text>
                    <View style={styles.badgeRow}>
                        <View style={[styles.categoryTag, { backgroundColor: habit.color + '15' }]}>
                            <Text style={[styles.categoryTagText, { color: habit.color }]}>
                                {habit.category || 'Other'}
                            </Text>
                        </View>
                        <View style={[styles.categoryTag, { backgroundColor: colors.surface }]}>
                            {habit.notificationType === 'interval' ? <Timer size={14} color={colors.textSecondary} /> : <Clock size={14} color={colors.textSecondary} />}
                            <Text style={[styles.categoryTagText, { color: colors.textSecondary }]}>
                                {habit.notificationType === 'interval' ? `Every ${habit.intervalHours}h` : habit.reminderTime || 'Off'}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.streakContainer}>
                    <View style={[styles.streakCard, { backgroundColor: colors.surface }]}>
                        <Flame size={24} color={colors.streak} />
                        <Text style={[styles.streakValue, { color: colors.text }]}>{current}</Text>
                        <Text style={[styles.streakLabel, { color: colors.textSecondary }]}>Current Streak</Text>
                    </View>
                    <View style={[styles.streakCard, { backgroundColor: colors.surface }]}>
                        <Trophy size={24} color={colors.accent} />
                        <Text style={[styles.streakValue, { color: colors.text }]}>{longest}</Text>
                        <Text style={[styles.streakLabel, { color: colors.textSecondary }]}>Best Streak</Text>
                    </View>
                </View>

                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <View style={styles.cardHeader}>
                        <TrendingUp size={18} color={colors.secondary} />
                        <Text style={[styles.cardTitle, { color: colors.text }]}>Insights</Text>
                    </View>
                    <View style={styles.scoreRow}>
                        <View>
                            <Text style={[styles.scoreValue, { color: colors.text }]}>{completionRate}%</Text>
                            <Text style={[styles.scoreLabel, { color: colors.textSecondary }]}>Success Rate</Text>
                        </View>
                        <View style={styles.statsMiniGrid}>
                            <View style={styles.miniStat}>
                                <Text style={[styles.miniStatVal, { color: colors.text }]}>{habit.completedDates.length}</Text>
                                <Text style={[styles.miniStatLab, { color: colors.textSecondary }]}>Total Done</Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <View style={styles.cardHeader}>
                        <Calendar size={18} color={colors.primary} />
                        <Text style={[styles.cardTitle, { color: colors.text }]}>Progress Grid</Text>
                    </View>

                    <View style={styles.heatmapGrid}>
                        {heatmapData.map((day) => (
                            <View
                                key={day.dateString}
                                style={[
                                    styles.heatCell,
                                    {
                                        backgroundColor: day.isCompleted ? habit.color : colors.border + '50',
                                        borderColor: day.isToday ? colors.primary : 'transparent',
                                        borderWidth: day.isToday ? 2 : 0,
                                        opacity: day.isScheduled ? 1 : 0.3
                                    }
                                ]}
                            />
                        ))}
                    </View>
                    <View style={styles.heatmapLegend}>
                        <Text style={[styles.legendText, { color: colors.textSecondary }]}>Less</Text>
                        <View style={[styles.legendBox, { backgroundColor: colors.border + '50' }]} />
                        <View style={[styles.legendBox, { backgroundColor: habit.color + '40' }]} />
                        <View style={[styles.legendBox, { backgroundColor: habit.color }]} />
                        <Text style={[styles.legendText, { color: colors.textSecondary }]}>More</Text>
                    </View>
                </View>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={handleDelete}
                    style={styles.deleteBtnWrapper}
                >
                    <View style={[styles.deleteButton, { backgroundColor: colors.error + '10' }]}>
                        <Trash2 size={18} color={colors.error} />
                        <Text style={[styles.deleteButtonText, { color: colors.error }]}>Delete Habit</Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: Spacing.lg,
        paddingTop: Spacing.md,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.02)',
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
    },
    scrollContent: {
        padding: Spacing.lg,
        paddingBottom: 40,
    },
    heroSection: {
        alignItems: 'center',
        marginBottom: Spacing.xl,
        paddingTop: Spacing.md,
    },
    heroGlow: {
        ...StyleSheet.absoluteFillObject,
        height: 180,
        borderBottomLeftRadius: 90,
        borderBottomRightRadius: 90,
    },
    mainIconContainer: {
        width: 100,
        height: 100,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
        ...Shadows.light,
    },
    habitName: {
        fontSize: 26,
        fontWeight: '800',
        marginBottom: Spacing.md,
        textAlign: 'center',
    },
    badgeRow: {
        flexDirection: 'row',
        gap: 12,
    },
    categoryTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BorderRadius.pill,
    },
    categoryTagText: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'capitalize',
    },
    streakContainer: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginBottom: Spacing.lg,
    },
    streakCard: {
        flex: 1,
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        alignItems: 'center',
        ...Shadows.light,
    },
    streakValue: {
        fontSize: 32,
        fontWeight: '800',
        marginVertical: 4,
    },
    streakLabel: {
        fontSize: 12,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    card: {
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.lg,
        ...Shadows.light,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '800',
    },
    scoreRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    scoreValue: {
        fontSize: 36,
        fontWeight: '800',
    },
    scoreLabel: {
        fontSize: 14,
        fontWeight: '600',
    },
    statsMiniGrid: {
        paddingLeft: Spacing.lg,
        borderLeftWidth: 1,
        borderLeftColor: 'rgba(0,0,0,0.05)',
    },
    miniStat: {
        alignItems: 'flex-end',
    },
    miniStatVal: {
        fontSize: 20,
        fontWeight: '800',
    },
    miniStatLab: {
        fontSize: 12,
        fontWeight: '600',
    },
    heatmapGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center',
    },
    heatCell: {
        width: (width - Spacing.lg * 4 - 56) / 7,
        aspectRatio: 1,
        borderRadius: 6,
    },
    heatmapLegend: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginTop: Spacing.lg,
        gap: 6,
    },
    legendText: {
        fontSize: 12,
        fontWeight: '600',
    },
    legendBox: {
        width: 12,
        height: 12,
        borderRadius: 3,
    },
    deleteBtnWrapper: {
        marginTop: Spacing.md,
    },
    deleteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.sm,
        paddingVertical: 14,
        borderRadius: BorderRadius.xl,
    },
    deleteButtonText: {
        fontSize: 16,
        fontWeight: '700',
    },
});
