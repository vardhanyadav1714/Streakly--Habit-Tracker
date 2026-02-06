import { cancelHabitReminder, scheduleHabitReminder, scheduleIntervalReminder } from '@/services/notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { differenceInDays, parseISO } from 'date-fns';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type HabitCategory = 'health' | 'work' | 'personal' | 'mind' | 'other';
export type NotificationType = 'time' | 'interval' | 'none';

export interface Habit {
    id: string;
    name: string;
    icon: string;
    color: string;
    category: HabitCategory;
    frequency: 'daily' | 'custom';
    days: number[]; // 0 for Sunday, 1 for Monday, etc.
    notificationType: NotificationType;
    reminderTime?: string; // "HH:mm" format
    intervalHours?: number;
    createdAt: string;
    completedDates: string[]; // ISO date strings "yyyy-MM-dd"
    isArchived?: boolean;
}

interface HabitState {
    habits: Habit[];
    theme: 'light' | 'dark' | 'system';
    globalNotificationsEnabled: boolean;
    addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => Promise<void>;
    updateHabit: (id: string, updates: Partial<Habit>) => Promise<void>;
    deleteHabit: (id: string) => Promise<void>;
    toggleHabit: (id: string, date: string) => void;
    setTheme: (theme: 'light' | 'dark' | 'system') => void;
    setGlobalNotifications: (enabled: boolean) => void;
    resetAllData: () => void;
}

export const useHabitStore = create<HabitState>()(
    persist(
        (set, get) => ({
            habits: [],
            theme: 'system',
            globalNotificationsEnabled: true,

            addHabit: async (habit) => {
                const id = Math.random().toString(36).substring(7);
                const newHabit: Habit = {
                    ...habit,
                    id,
                    createdAt: new Date().toISOString(),
                    completedDates: [],
                };

                if (habit.notificationType === 'time' && habit.reminderTime) {
                    await scheduleHabitReminder(id, habit.name, habit.reminderTime);
                } else if (habit.notificationType === 'interval' && habit.intervalHours) {
                    await scheduleIntervalReminder(id, habit.name, habit.intervalHours);
                }

                set((state) => ({ habits: [...state.habits, newHabit] }));
            },

            updateHabit: async (id, updates) => {
                const habits = get().habits;
                const habit = habits.find(h => h.id === id);

                if (habit) {
                    const finalHabit = { ...habit, ...updates };

                    // If notification settings changed
                    if (updates.notificationType !== undefined || updates.reminderTime !== undefined || updates.intervalHours !== undefined || updates.name !== undefined) {
                        await cancelHabitReminder(id);

                        if (finalHabit.notificationType === 'time' && finalHabit.reminderTime) {
                            await scheduleHabitReminder(id, finalHabit.name, finalHabit.reminderTime);
                        } else if (finalHabit.notificationType === 'interval' && finalHabit.intervalHours) {
                            await scheduleIntervalReminder(id, finalHabit.name, finalHabit.intervalHours);
                        }
                    }
                }

                set((state) => ({
                    habits: state.habits.map((h) =>
                        h.id === id ? { ...h, ...updates } : h
                    ),
                }));
            },

            deleteHabit: async (id) => {
                await cancelHabitReminder(id);
                set((state) => ({
                    habits: state.habits.filter((h) => h.id !== id),
                }));
            },

            toggleHabit: (id, dateString) => {
                set((state) => ({
                    habits: state.habits.map((h) => {
                        if (h.id === id) {
                            const completedDates = [...h.completedDates];
                            const index = completedDates.indexOf(dateString);
                            if (index > -1) {
                                completedDates.splice(index, 1);
                            } else {
                                completedDates.push(dateString);
                            }
                            return { ...h, completedDates };
                        }
                        return h;
                    }),
                }));
            },

            setTheme: (theme) => set({ theme }),

            setGlobalNotifications: (enabled) => {
                set({ globalNotificationsEnabled: enabled });
                if (!enabled) {
                    // Cancel all active reminders if notifications are disabled globally
                    get().habits.forEach(h => cancelHabitReminder(h.id));
                } else {
                    // Reschedule everything
                    get().habits.forEach(async (h) => {
                        if (h.notificationType === 'time' && h.reminderTime) {
                            await scheduleHabitReminder(h.id, h.name, h.reminderTime);
                        } else if (h.notificationType === 'interval' && h.intervalHours) {
                            await scheduleIntervalReminder(h.id, h.name, h.intervalHours);
                        }
                    });
                }
            },

            resetAllData: () => {
                get().habits.forEach(h => cancelHabitReminder(h.id));
                set({ habits: [] });
            },
        }),
        {
            name: 'streaky-storage',
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => {
                return (state, error) => {
                    // Hydration complete
                };
            },
        }
    )
);

// Helper to calculate streaks
export const calculateStreak = (completedDates: string[]) => {
    if (completedDates.length === 0) return { current: 0, longest: 0 };

    const sortedDates = [...completedDates]
        .map((d) => parseISO(d))
        .sort((a, b) => b.getTime() - a.getTime());

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 1;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastCompleted = sortedDates[0];
    lastCompleted.setHours(0, 0, 0, 0);

    const diff = differenceInDays(today, lastCompleted);

    // If last completion was today or yesterday, streak might be active
    if (diff <= 1) {
        currentStreak = 1;
        for (let i = 0; i < sortedDates.length - 1; i++) {
            const current = sortedDates[i];
            const next = sortedDates[i + 1];
            if (differenceInDays(current, next) === 1) {
                currentStreak++;
            } else {
                break;
            }
        }
    }

    // Calculate longest streak
    const ascendingDates = [...sortedDates].reverse();
    for (let i = 0; i < ascendingDates.length - 1; i++) {
        const current = ascendingDates[i];
        const next = ascendingDates[i + 1];
        if (differenceInDays(next, current) === 1) {
            tempStreak++;
        } else {
            longestStreak = Math.max(longestStreak, tempStreak);
            tempStreak = 1;
        }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    return { current: currentStreak, longest: longestStreak };
};
