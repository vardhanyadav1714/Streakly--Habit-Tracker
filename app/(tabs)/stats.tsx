import { format, subDays } from 'date-fns';
import { LinearGradient } from 'expo-linear-gradient';
import {
    Activity,
    CheckCircle2,
    Flame,
    PieChart as PieChartIcon,
    Target,
    Trophy,
    Zap
} from 'lucide-react-native';
import React, { useMemo } from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { calculateStreak, HabitCategory, useHabitStore } from '@/store/useHabitStore';

const { width } = Dimensions.get('window');

export default function StatsScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { habits } = useHabitStore();

    const stats = useMemo(() => {
        const today = format(new Date(), 'yyyy-MM-dd');
        const totalHabits = habits.length;
        const completedToday = habits.filter((h) => h.completedDates.includes(today)).length;

        let bestStreak = 0;
        let totalCompletions = 0;
        const categoryCounts: Record<HabitCategory, number> = {
            health: 0,
            work: 0,
            personal: 0,
            mind: 0,
            other: 0,
        };

        habits.forEach((habit) => {
            const { longest } = calculateStreak(habit.completedDates);
            bestStreak = Math.max(bestStreak, longest);
            totalCompletions += habit.completedDates.length;
            if (habit.category) {
                categoryCounts[habit.category] += habit.completedDates.length;
            }
        });

        const last7Days = Array.from({ length: 7 }).map((_, i) => {
            const date = subDays(new Date(), 6 - i);
            const dateString = format(date, 'yyyy-MM-dd');
            const count = habits.filter(h => h.completedDates.includes(dateString)).length;
            return {
                label: format(date, 'EEE'),
                count,
                dateString,
            };
        });

        return {
            totalHabits,
            completedToday,
            bestStreak,
            totalCompletions,
            categoryCounts,
            last7Days,
        };
    }, [habits]);

    const StatCard = ({ title, value, icon: Icon, color }: any) => (
        <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.statIconContainer, { backgroundColor: color + '15' }]}>
                <Icon size={20} color={color} />
            </View>
            <View>
                <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
                <Text style={[styles.statTitle, { color: colors.textSecondary }]}>{title}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Statistics</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.grid}>
                    <StatCard title="Total Habits" value={stats.totalHabits} icon={Target} color={colors.primary} />
                    <StatCard title="Done Today" value={stats.completedToday} icon={CheckCircle2} color={colors.secondary} />
                    <StatCard title="Best Streak" value={`${stats.bestStreak}d`} icon={Flame} color={colors.streak} />
                    <StatCard title="Total Done" value={stats.totalCompletions} icon={Trophy} color={colors.accent} />
                </View>

                <View style={[styles.overviewCard, { backgroundColor: colors.surface }]}>
                    <View style={styles.cardHeader}>
                        <Activity color={colors.primary} size={20} />
                        <Text style={[styles.cardTitle, { color: colors.text }]}>Weekly Activity</Text>
                    </View>
                    <View style={styles.chartContainer}>
                        {stats.last7Days.map((day) => (
                            <View key={day.dateString} style={styles.chartColumn}>
                                <View style={[styles.chartBarBase, { backgroundColor: colors.border + '50' }]}>
                                    <LinearGradient
                                        colors={[colors.primary, colors.secondary]}
                                        style={[
                                            styles.chartBarFill,
                                            {
                                                height: stats.totalHabits > 0 ? `${(day.count / stats.totalHabits) * 100}%` : 0
                                            }
                                        ]}
                                    />
                                </View>
                                <Text style={[styles.chartLabel, { color: colors.textSecondary }]}>{day.label}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={[styles.overviewCard, { backgroundColor: colors.surface }]}>
                    <View style={styles.cardHeader}>
                        <PieChartIcon color={colors.secondary} size={20} />
                        <Text style={[styles.cardTitle, { color: colors.text }]}>Category Focus</Text>
                    </View>
                    <View style={styles.categoryGrid}>
                        {(Object.entries(stats.categoryCounts) as [HabitCategory, number][]).map(([cat, count]) => {
                            if (count === 0 && stats.totalCompletions > 0) return null;
                            const percentage = stats.totalCompletions > 0 ? Math.round((count / stats.totalCompletions) * 100) : 0;
                            return (
                                <View key={cat} style={styles.categoryItem}>
                                    <View style={styles.categoryRow}>
                                        <Text style={[styles.categoryName, { color: colors.text }]}>{cat}</Text>
                                        <Text style={[styles.categoryPercent, { color: colors.textSecondary }]}>{percentage}%</Text>
                                    </View>
                                    <View style={[styles.miniBarBase, { backgroundColor: colors.border + '50' }]}>
                                        <LinearGradient
                                            colors={[colors.secondary, colors.primary]}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={[styles.miniBarFill, { width: `${percentage}%` }]}
                                        />
                                    </View>
                                </View>
                            );
                        })}
                        {stats.totalCompletions === 0 && (
                            <Text style={[styles.infoText, { color: colors.textSecondary }]}>Complete habits to see your stats here.</Text>
                        )}
                    </View>
                </View>

                <View style={[styles.insightCard, { backgroundColor: colors.surface }]}>
                    <View style={[styles.insightIconBox, { backgroundColor: colors.accent + '15' }]}>
                        <Zap size={20} color={colors.accent} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.insightTitle, { color: colors.text }]}>Quick Tip</Text>
                        <Text style={[styles.insightDesc, { color: colors.textSecondary }]}>
                            {stats.bestStreak > 5
                                ? "Excellent consistency! You're building strong momentum."
                                : "Try to complete your habits early in the day for a better success rate."}
                        </Text>
                    </View>
                </View>

                <View style={{ height: Spacing.lg }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: Spacing.lg,
        paddingTop: Spacing.md,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
    },
    scrollContent: {
        padding: Spacing.lg,
        paddingTop: 0,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
        marginBottom: Spacing.xl,
    },
    statCard: {
        width: (width - Spacing.lg * 2 - Spacing.md) / 2,
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        ...Shadows.light,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    statIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statValue: {
        fontSize: 22,
        fontWeight: '800',
    },
    statTitle: {
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    overviewCard: {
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
        marginBottom: Spacing.xl,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '800',
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 120,
        paddingBottom: 20,
    },
    chartColumn: {
        alignItems: 'center',
        width: 40,
    },
    chartBarBase: {
        width: 10,
        height: 80,
        borderRadius: 5,
        overflow: 'hidden',
        justifyContent: 'flex-end',
    },
    chartBarFill: {
        width: '100%',
        borderRadius: 5,
    },
    chartLabel: {
        fontSize: 10,
        fontWeight: '800',
        marginTop: 10,
    },
    categoryGrid: {
        gap: Spacing.lg,
    },
    categoryItem: {},
    categoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    categoryName: {
        fontSize: 15,
        fontWeight: '700',
        textTransform: 'capitalize',
    },
    categoryPercent: {
        fontSize: 14,
        fontWeight: '700',
    },
    miniBarBase: {
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
    },
    miniBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    insightCard: {
        flexDirection: 'row',
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        gap: Spacing.lg,
        marginTop: Spacing.md,
        ...Shadows.light,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    insightIconBox: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    insightTitle: {
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 4,
    },
    insightDesc: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: '500',
    },
    infoText: {
        fontSize: 14,
        textAlign: 'center',
        padding: Spacing.xl,
    },
});
