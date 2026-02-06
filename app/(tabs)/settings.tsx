import { useRouter } from 'expo-router';
import {
    Bell,
    ChevronRight,
    Info,
    Monitor,
    Moon,
    Shield,
    Sun,
    Trash2
} from 'lucide-react-native';
import React from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useHabitStore } from '@/store/useHabitStore';

export default function SettingsScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];
    const { theme, setTheme, resetAllData, globalNotificationsEnabled } = useHabitStore();

    const handleReset = () => {
        Alert.alert(
            'Reset Data',
            'This will permanently delete all your habits and progress. This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Reset All',
                    style: 'destructive',
                    onPress: () => {
                        resetAllData();
                        Alert.alert('Success', 'All data has been cleared.');
                    }
                },
            ]
        );
    };

    const SettingRow = ({ icon: Icon, label, value, onPress, last, color = colors.primary }: any) => (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            style={[styles.settingRow, { borderBottomColor: last ? 'transparent' : colors.border }]}
        >
            <View style={[styles.settingIcon, { backgroundColor: color + '15' }]}>
                <Icon size={20} color={color} />
            </View>
            <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
            <View style={styles.settingValueContainer}>
                {value && <Text style={[styles.settingValue, { color: colors.textSecondary }]}>{value}</Text>}
                <ChevronRight size={18} color={colors.tabIconDefault} />
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>APPEARANCE</Text>
                    <View style={[styles.card, { backgroundColor: colors.surface }]}>
                        <View style={styles.themeSelector}>
                            {[
                                { id: 'light', label: 'Light', icon: Sun },
                                { id: 'dark', label: 'Dark', icon: Moon },
                                { id: 'system', label: 'System', icon: Monitor },
                            ].map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    onPress={() => setTheme(item.id as any)}
                                    style={[
                                        styles.themeButton,
                                        theme === item.id && { backgroundColor: colors.primary }
                                    ]}
                                >
                                    <item.icon size={18} color={theme === item.id ? '#FFF' : colors.textSecondary} />
                                    <Text style={[styles.themeLabel, { color: theme === item.id ? '#FFF' : colors.textSecondary }]}>
                                        {item.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>PREFERENCES</Text>
                    <View style={[styles.card, { backgroundColor: colors.surface }]}>
                        <SettingRow
                            icon={Bell}
                            label="Notifications"
                            value={globalNotificationsEnabled ? 'On' : 'Off'}
                            onPress={() => router.push('/notification-settings')}
                        />
                        <SettingRow
                            icon={Shield}
                            label="Privacy"
                            onPress={() => router.push('/privacy')}
                            last
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.error }]}>DANGER ZONE</Text>
                    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.error + '30', borderWidth: 1 }]}>
                        <SettingRow
                            icon={Trash2}
                            label="Reset All Data"
                            color={colors.error}
                            onPress={handleReset}
                            last
                        />
                    </View>
                </View>

                <View style={styles.footer}>
                    <Info size={16} color={colors.textSecondary} />
                    <Text style={[styles.versionText, { color: colors.textSecondary }]}>
                        Streaky v1.2.0
                    </Text>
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
        paddingBottom: 40,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1.5,
        marginBottom: Spacing.md,
        marginLeft: 4,
    },
    card: {
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.light,
    },
    themeSelector: {
        flexDirection: 'row',
        padding: Spacing.md,
        gap: Spacing.md,
    },
    themeButton: {
        flex: 1,
        height: 48,
        borderRadius: BorderRadius.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: 'rgba(0,0,0,0.03)',
    },
    themeLabel: {
        fontSize: 13,
        fontWeight: '700',
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.lg,
        borderBottomWidth: 1,
    },
    settingIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    settingLabel: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
    },
    settingValueContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    settingValue: {
        fontSize: 14,
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: Spacing.xl,
        opacity: 0.6,
    },
    versionText: {
        fontSize: 12,
        fontWeight: '600',
    },
});
