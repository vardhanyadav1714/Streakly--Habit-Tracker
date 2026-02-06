import { format } from 'date-fns';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Flame, Plus } from 'lucide-react-native';
import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { Confetti } from '@/components/Confetti';
import { HabitCard } from '@/components/HabitCard';
import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useHabitStore } from '@/store/useHabitStore';

const { width } = Dimensions.get('window');

const ListHeader = memo(({ colors, stats, dateDisplay }: any) => {
  return (
    <View style={styles.headerSection}>
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.appName, { color: colors.text }]}>My Habits</Text>
          <Text style={[styles.dateText, { color: colors.textSecondary }]}>{dateDisplay}</Text>
        </View>
      </View>

      <LinearGradient
        colors={[colors.primary, colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.summaryCard}
      >
        <View style={styles.summaryInfo}>
          <View style={{ flex: 1 }}>
            <Text style={styles.summaryTitle}>Daily Progress</Text>
            <Text style={styles.summarySubtitle}>
              {stats.completed} of {stats.total} habits done
            </Text>
          </View>
          <View style={styles.progressCircle}>
            <Text style={styles.progressText}>{Math.round(stats.progress * 100)}%</Text>
          </View>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBarFill, { width: `${stats.progress * 100}%` }]} />
        </View>
      </LinearGradient>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Today</Text>
      </View>
    </View>
  );
});

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { habits, toggleHabit } = useHabitStore();
  const [showConfetti, setShowConfetti] = useState(false);

  const today = format(new Date(), 'yyyy-MM-dd');
  const dateDisplay = format(new Date(), 'EEEE, MMMM do');

  const habitsToday = useMemo(() => {
    return habits.filter((habit) => {
      if (habit.frequency === 'daily') return true;
      const dayOfWeek = new Date().getDay();
      return habit.days.includes(dayOfWeek);
    });
  }, [habits]);

  const stats = useMemo(() => {
    const total = habitsToday.length;
    const completed = habitsToday.filter(h => h.completedDates.includes(today)).length;
    const progress = total > 0 ? (completed / total) : 0;
    return { total, completed, progress };
  }, [habitsToday, today]);

  const handleToggle = useCallback((id: string, currentlyCompleted: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleHabit(id, today);
    if (!currentlyCompleted) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [today, toggleHabit]);

  const handlePressHabit = useCallback((id: string) => {
    router.push(`/habit/${id}`);
  }, [router]);

  const renderItem = ({ item, index }: any) => {
    const isCompleted = item.completedDates.includes(today);
    return (
      <HabitCard
        habit={item}
        isCompleted={isCompleted}
        colors={colors}
        onToggle={handleToggle}
        onPress={handlePressHabit}
        index={index}
      />
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
      <Confetti active={showConfetti} onFinished={() => setShowConfetti(false)} />

      <FlatList
        data={habitsToday}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={<ListHeader colors={colors} stats={stats} dateDisplay={dateDisplay} />}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={[styles.emptyIconContainer, { backgroundColor: colors.surface }]}>
              <Flame size={48} color={colors.tabIconDefault} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No tasks today
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Add a new habit to get started on your journey.
            </Text>
            <TouchableOpacity
              style={[styles.emptyButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/add-habit')}
            >
              <Plus size={20} color="#FFF" />
              <Text style={styles.emptyButtonText}>Create First Habit</Text>
            </TouchableOpacity>
          </View>
        }
      />

      <View style={styles.fabContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/add-habit')}
          style={[styles.addButton, { backgroundColor: colors.primary }]}
        >
          <Plus color="#FFF" size={32} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: Spacing.lg,
    paddingBottom: 120,
  },
  headerSection: {
    marginBottom: Spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingTop: Spacing.xs,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  summaryCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    ...Shadows.medium,
  },
  summaryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  summaryTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '800',
  },
  summarySubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 2,
  },
  progressCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 2,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFF',
    borderRadius: 3,
  },
  sectionHeader: {
    marginTop: Spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.light,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: BorderRadius.pill,
    ...Shadows.medium,
  },
  emptyButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    zIndex: 999,
  },
  addButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.medium,
  },
});
