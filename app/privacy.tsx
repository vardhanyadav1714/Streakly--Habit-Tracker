import { Stack, useRouter } from 'expo-router';
import { ChevronLeft, EyeOff, Lock, ServerOff, Shield } from 'lucide-react-native';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function PrivacyScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    const PrivacySection = ({ icon: Icon, title, content }: any) => (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <View style={[styles.iconBox, { backgroundColor: colors.primary + '10' }]}>
                    <Icon size={20} color={colors.primary} />
                </View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
            </View>
            <Text style={[styles.sectionContent, { color: colors.textSecondary }]}>{content}</Text>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: colors.text }]}>Privacy Policy</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.hero}>
                    <Shield size={48} color={colors.primary} />
                    <Text style={[styles.heroTitle, { color: colors.text }]}>Your Data, Your Control</Text>
                    <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
                        Streaky is built on a "Privacy-First" architecture. We believe your habits should stay personal.
                    </Text>
                </View>

                <PrivacySection
                    icon={Lock}
                    title="Local Storage Only"
                    content="All your habit data, completion history, and personal settings are stored locally on your device via AsyncStorage. We do not use any cloud databases to store your habit records."
                />

                <PrivacySection
                    icon={ServerOff}
                    title="No External Servers"
                    content="Streaky operates entirely offline. Your data is never transmitted to our servers or any third-party analytics platforms. What happens in Streaky, stays in Streaky."
                />

                <PrivacySection
                    icon={EyeOff}
                    title="No Tracking"
                    content="We do not track your usage behavior, location, or device identifiers. There are no advertising IDs or marketing pixels integrated into this application."
                />

                <View style={[styles.footerCard, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.footerText, { color: colors.text }]}>
                        By using Streaky, you agree that your data remains your property, stored securely on your hardware.
                    </Text>
                    <Text style={[styles.lastUpdated, { color: colors.textSecondary }]}>
                        Last updated: February 2024
                    </Text>
                </View>

                <View style={{ height: 40 }} />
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
    hero: {
        alignItems: 'center',
        marginBottom: Spacing.xxl,
        paddingVertical: Spacing.xl,
    },
    heroTitle: {
        fontSize: 24,
        fontWeight: '800',
        marginTop: Spacing.lg,
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 15,
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 20,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
    },
    sectionContent: {
        fontSize: 14,
        lineHeight: 22,
        fontWeight: '500',
        paddingLeft: 48,
    },
    footerCard: {
        marginTop: Spacing.xl,
        padding: Spacing.xl,
        borderRadius: BorderRadius.xl,
        ...Shadows.light,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
    },
    footerText: {
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 20,
        textAlign: 'center',
        marginBottom: 12,
    },
    lastUpdated: {
        fontSize: 12,
        textAlign: 'center',
        fontStyle: 'italic',
    },
});
