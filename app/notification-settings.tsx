import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, Clock, ShieldCheck, Timer } from 'lucide-react-native';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useHabitStore } from '@/store/useHabitStore';

export default function NotificationSettingsScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { globalNotificationsEnabled, setGlobalNotifications } = useHabitStore();

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={[styles.card, { backgroundColor: colors.surface }]}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <Text style={[styles.settingTitle, { color: colors.text }]}>Enable Reminders</Text>
                            <Text style={[styles.settingDesc, { color: colors.textSecondary }]}>
                                Receive alerts for your daily habits and intervals.
                            </Text>
                        </View>
                        <Switch
                            value={globalNotificationsEnabled}
                            onValueChange={setGlobalNotifications}
                            trackColor={{ false: colors.border, true: colors.primary }}
                            thumbColor="#FFF"
                        />
                    </View>
                </View>

                <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>HOW IT WORKS</Text>

                <View style={[styles.infoItem, { backgroundColor: colors.surface }]}>
                    <View style={[styles.iconBox, { backgroundColor: colors.primary + '15' }]}>
                        <Clock size={20} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.infoTitle, { color: colors.text }]}>Daily Reminders</Text>
                        <Text style={[styles.infoDesc, { color: colors.textSecondary }]}>
                            Simple alerts sent at a specific time you choose for each habit.
                        </Text>
                    </View>
                </View>

                <View style={[styles.infoItem, { backgroundColor: colors.surface }]}>
                    <View style={[styles.iconBox, { backgroundColor: colors.secondary + '15' }]}>
                        <Timer size={20} color={colors.secondary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.infoTitle, { color: colors.text }]}>Interval Reminders</Text>
                        <Text style={[styles.infoDesc, { color: colors.textSecondary }]}>
                            Smart checks sent every few hours to keep you consistent throughout the day.
                        </Text>
                    </View>
                </View>

                <View style={[styles.infoItem, { backgroundColor: colors.surface }]}>
                    <View style={[styles.iconBox, { backgroundColor: colors.accent + '15' }]}>
                        <ShieldCheck size={20} color={colors.accent} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.infoTitle, { color: colors.text }]}>Native Integration</Text>
                        <Text style={[styles.infoDesc, { color: colors.textSecondary }]}>
                            Using system-level notification triggers for maximum reliability and battery efficiency.
                        </Text>
                    </View>
                </View>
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
        paddingBottom: Spacing.md,
    },
    backButton: {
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
    content: {
        padding: Spacing.lg,
    },
    card: {
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        ...Shadows.light,
        marginBottom: Spacing.xl,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    settingInfo: {
        flex: 1,
        paddingRight: Spacing.md,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    settingDesc: {
        fontSize: 13,
        fontWeight: '500',
        lineHeight: 18,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '800',
        letterSpacing: 1.2,
        marginBottom: Spacing.md,
        marginLeft: 4,
    },
    infoItem: {
        flexDirection: 'row',
        padding: Spacing.lg,
        borderRadius: BorderRadius.xl,
        marginBottom: Spacing.md,
        gap: Spacing.lg,
        ...Shadows.light,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoTitle: {
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 4,
    },
    infoDesc: {
        fontSize: 13,
        fontWeight: '500',
        lineHeight: 18,
    },
});
