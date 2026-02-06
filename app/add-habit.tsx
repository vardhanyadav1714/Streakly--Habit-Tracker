import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Bell, Check, Clock, Timer, X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { HabitCategory, NotificationType, useHabitStore } from '@/store/useHabitStore';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ICONS = ['🔥', '💧', '🥗', '🏃', '📚', '🧘', '🍎', '💪', '🎸', '🎨', '💻', '🔋', '✨', '🧠', '🌿'];
const PRESET_COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6', '#06B6D4', '#F97316'];

const CATEGORIES: { id: HabitCategory; label: string; icon: string }[] = [
    { id: 'health', label: 'Health', icon: '🏃' },
    { id: 'mind', label: 'Mind', icon: '🧘' },
    { id: 'work', label: 'Work', icon: '💻' },
    { id: 'personal', label: 'Personal', icon: '✨' },
    { id: 'other', label: 'Other', icon: '🌿' },
];

const NOTIFICATION_OPTIONS: { id: NotificationType; label: string; icon: any }[] = [
    { id: 'none', label: 'Off', icon: Bell },
    { id: 'time', label: 'Daily', icon: Clock },
    { id: 'interval', label: 'Interval', icon: Timer },
];

const INTERVAL_OPTIONS = [1, 2, 3, 4, 6, 8, 12];

export default function AddHabitScreen() {
    const { id } = useLocalSearchParams<{ id?: string }>();
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { addHabit, updateHabit, habits } = useHabitStore();

    const isEditing = !!id;
    const existingHabit = id ? habits.find(h => h.id === id) : null;

    const [name, setName] = useState('');
    const [frequency, setFrequency] = useState<'daily' | 'custom'>('daily');
    const [selectedDays, setSelectedDays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6]);
    const [selectedIcon, setSelectedIcon] = useState(ICONS[0]);
    const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);
    const [category, setCategory] = useState<HabitCategory>('health');
    const [notificationType, setNotificationType] = useState<NotificationType>('none');
    const [reminderTime, setReminderTime] = useState('08:00');
    const [intervalHours, setIntervalHours] = useState(2);
    const [error, setError] = useState('');

    useEffect(() => {
        if (existingHabit) {
            setName(existingHabit.name);
            setFrequency(existingHabit.frequency);
            setSelectedDays(existingHabit.days);
            setSelectedIcon(existingHabit.icon);
            setSelectedColor(existingHabit.color);
            setCategory(existingHabit.category || 'health');
            setNotificationType(existingHabit.notificationType || 'none');
            setReminderTime(existingHabit.reminderTime || '08:00');
            setIntervalHours(existingHabit.intervalHours || 2);
        }
    }, [existingHabit]);

    const handleSave = async () => {
        if (!name.trim()) {
            setError('Name is required');
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            return;
        }

        const habitData = {
            name: name.trim(),
            frequency,
            days: frequency === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : selectedDays,
            icon: selectedIcon,
            color: selectedColor,
            category,
            notificationType,
            reminderTime: notificationType === 'time' ? reminderTime : undefined,
            intervalHours: notificationType === 'interval' ? intervalHours : undefined,
        };

        if (isEditing && id) {
            await updateHabit(id, habitData);
        } else {
            await addHabit(habitData);
        }

        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
                    <X size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: colors.text }]}>{isEditing ? 'Edit Habit' : 'New Habit'}</Text>
                <TouchableOpacity onPress={handleSave} style={styles.headerButton}>
                    <Check size={26} color={colors.primary} />
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>HABIT NAME</Text>
                        <View style={[styles.inputWrapper, { backgroundColor: colors.surface, borderColor: error ? colors.error : colors.border }]}>
                            <TextInput
                                style={[styles.input, { color: colors.text }]}
                                placeholder="What do you want to do?"
                                placeholderTextColor={colors.tabIconDefault}
                                value={name}
                                onChangeText={(text) => {
                                    setName(text);
                                    if (error) setError('');
                                }}
                            />
                        </View>
                        {error ? <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text> : null}
                    </View>

                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>CATEGORY</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipScroll}>
                            {CATEGORIES.map((cat) => (
                                <TouchableOpacity
                                    key={cat.id}
                                    onPress={() => setCategory(cat.id)}
                                    style={[
                                        styles.categoryChip,
                                        { backgroundColor: colors.surface, borderColor: colors.border },
                                        category === cat.id && { backgroundColor: selectedColor || colors.primary, borderColor: selectedColor || colors.primary }
                                    ]}
                                >
                                    <Text style={[styles.categoryText, { color: category === cat.id ? '#FFF' : colors.text }]}>
                                        {cat.icon} {cat.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>REMINDERS</Text>
                        <View style={styles.notificationToggleGroup}>
                            {NOTIFICATION_OPTIONS.map((opt) => (
                                <TouchableOpacity
                                    key={opt.id}
                                    onPress={() => setNotificationType(opt.id)}
                                    style={[
                                        styles.notificationOption,
                                        { backgroundColor: colors.surface, borderColor: colors.border },
                                        notificationType === opt.id && { borderColor: colors.primary, borderWidth: 2 }
                                    ]}
                                >
                                    <opt.icon size={20} color={notificationType === opt.id ? colors.primary : colors.textSecondary} />
                                    <Text style={[styles.notificationLabel, { color: notificationType === opt.id ? colors.primary : colors.textSecondary }]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {notificationType === 'time' && (
                            <View style={[styles.subSection, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                                <Clock size={20} color={colors.primary} />
                                <TextInput
                                    style={[styles.timeInput, { color: colors.text }]}
                                    value={reminderTime}
                                    onChangeText={setReminderTime}
                                    placeholder="08:00"
                                    maxLength={5}
                                    keyboardType="numbers-and-punctuation"
                                />
                                <Text style={{ color: colors.textSecondary, fontSize: 12 }}>(24h format)</Text>
                            </View>
                        )}

                        {notificationType === 'interval' && (
                            <View style={styles.intervalGrid}>
                                {INTERVAL_OPTIONS.map((h) => (
                                    <TouchableOpacity
                                        key={h}
                                        onPress={() => setIntervalHours(h)}
                                        style={[
                                            styles.intervalChip,
                                            { backgroundColor: colors.background, borderColor: colors.border },
                                            intervalHours === h && { backgroundColor: colors.primary, borderColor: colors.primary }
                                        ]}
                                    >
                                        <Text style={[styles.intervalText, { color: intervalHours === h ? '#FFF' : colors.text }]}>
                                            Every {h}h
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>

                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>APPEARANCE</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipScroll}>
                            {ICONS.map((icon) => (
                                <TouchableOpacity
                                    key={icon}
                                    onPress={() => setSelectedIcon(icon)}
                                    style={[
                                        styles.iconPicker,
                                        { backgroundColor: colors.surface },
                                        selectedIcon === icon && { borderColor: colors.primary, borderWidth: 2 }
                                    ]}
                                >
                                    <Text style={{ fontSize: 24 }}>{icon}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <View style={styles.colorPalette}>
                            {PRESET_COLORS.map((color) => (
                                <TouchableOpacity
                                    key={color}
                                    onPress={() => setSelectedColor(color)}
                                    style={[
                                        styles.colorCircle,
                                        { backgroundColor: color },
                                        selectedColor === color && { borderWidth: 3, borderColor: colors.background }
                                    ]}
                                />
                            ))}
                        </View>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={handleSave}
                        style={styles.saveActionButton}
                    >
                        <LinearGradient
                            colors={[colors.primary, colors.secondary]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.saveGradient}
                        >
                            <Text style={styles.saveButtonText}>{isEditing ? 'Save Changes' : 'Create Habit'}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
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
    },
    headerButton: {
        padding: Spacing.xs,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
    },
    scrollContent: {
        padding: Spacing.lg,
        paddingBottom: 40,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1.2,
        marginBottom: Spacing.md,
    },
    inputWrapper: {
        height: 54,
        borderRadius: BorderRadius.xl,
        paddingHorizontal: Spacing.md,
        justifyContent: 'center',
        borderWidth: 1,
        ...Shadows.light,
    },
    input: {
        fontSize: 16,
        fontWeight: '600',
    },
    errorText: {
        fontSize: 12,
        marginTop: 6,
        marginLeft: 4,
        fontWeight: '600',
    },
    chipScroll: {
        gap: Spacing.sm,
        paddingRight: Spacing.lg,
    },
    categoryChip: {
        paddingHorizontal: Spacing.lg,
        paddingVertical: 10,
        borderRadius: BorderRadius.pill,
        borderWidth: 1,
    },
    categoryText: {
        fontWeight: '700',
        fontSize: 14,
    },
    notificationToggleGroup: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginBottom: Spacing.md,
    },
    notificationOption: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        alignItems: 'center',
        gap: 6,
    },
    notificationLabel: {
        fontSize: 12,
        fontWeight: '700',
    },
    subSection: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        gap: Spacing.md,
        marginTop: Spacing.xs,
    },
    timeInput: {
        fontSize: 20,
        fontWeight: '800',
        width: 60,
    },
    intervalGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
        marginTop: Spacing.xs,
    },
    intervalChip: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: BorderRadius.pill,
        borderWidth: 1,
    },
    intervalText: {
        fontSize: 13,
        fontWeight: '800',
    },
    iconPicker: {
        width: 54,
        height: 54,
        borderRadius: BorderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'transparent',
        ...Shadows.light,
    },
    colorPalette: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
        marginTop: Spacing.xl,
    },
    colorCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        ...Shadows.light,
    },
    saveActionButton: {
        marginTop: Spacing.xxl,
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.medium,
    },
    saveGradient: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: '800',
    },
});
