import { LinearGradient } from 'expo-linear-gradient';
import * as Notifications from 'expo-notifications';
import { Bell, ShieldCheck, X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Dimensions, Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';

import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

export const PermissionOnboarding = () => {
    const [visible, setVisible] = useState(false);
    const colorScheme = useColorScheme() ?? 'light';
    const colors = Colors[colorScheme];

    useEffect(() => {
        checkPermission();
    }, []);

    const checkPermission = async () => {
        if (Platform.OS === 'web') return;
        const { status } = await Notifications.getPermissionsAsync();
        if (status !== 'granted') {
            setTimeout(() => setVisible(true), 2000);
        }
    };

    const handleRequest = async () => {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status === 'granted') {
            setVisible(false);
        } else {
            setVisible(false);
        }
    };

    if (Platform.OS === 'web') return null;

    return (
        <Modal transparent visible={visible} animationType="none">
            <View style={styles.overlay}>
                <Animated.View entering={FadeIn.duration(300)} style={styles.backdrop} />

                <Animated.View entering={SlideInDown.springify()} style={[styles.sheet, { backgroundColor: colors.background }]}>
                    <View style={[styles.handle, { backgroundColor: colors.border }]} />

                    <TouchableOpacity onPress={() => setVisible(false)} style={styles.closeBtn}>
                        <X size={20} color={colors.textSecondary} />
                    </TouchableOpacity>

                    <View style={styles.content}>
                        <LinearGradient
                            colors={[colors.primary + '15', colors.secondary + '15']}
                            style={styles.iconContainer}
                        >
                            <Bell size={36} color={colors.primary} />
                        </LinearGradient>

                        <Text style={[styles.title, { color: colors.text }]}>Stay Consistent</Text>
                        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                            Enable reminders to stay on track with your habits and never miss a streak.
                        </Text>

                        <View style={styles.features}>
                            <View style={styles.featureItem}>
                                <ShieldCheck size={18} color={colors.primary} />
                                <Text style={[styles.featureText, { color: colors.text }]}>Daily & Interval Reminders</Text>
                            </View>
                            <View style={styles.featureItem}>
                                <ShieldCheck size={18} color={colors.primary} />
                                <Text style={[styles.featureText, { color: colors.text }]}>Smart Progress Checks</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={handleRequest}
                            style={styles.actionButton}
                        >
                            <LinearGradient
                                colors={[colors.primary, colors.secondary]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.gradient}
                            >
                                <Text style={styles.buttonText}>Enable Notifications</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setVisible(false)} style={styles.maybeLater}>
                            <Text style={[styles.maybeText, { color: colors.textSecondary }]}>Maybe later</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    sheet: {
        padding: Spacing.xl,
        borderTopLeftRadius: BorderRadius.xxl,
        borderTopRightRadius: BorderRadius.xxl,
        paddingBottom: Platform.OS === 'ios' ? 40 : 20,
        ...Shadows.medium,
    },
    handle: {
        width: 36,
        height: 4,
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: Spacing.xl,
    },
    closeBtn: {
        position: 'absolute',
        top: 20,
        right: 20,
        padding: 8,
    },
    content: {
        alignItems: 'center',
    },
    iconContainer: {
        width: 72,
        height: 72,
        borderRadius: 36,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: Spacing.xl,
        paddingHorizontal: 20,
    },
    features: {
        width: '100%',
        gap: 12,
        marginBottom: Spacing.xl,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: 'rgba(0,0,0,0.03)',
        padding: 12,
        borderRadius: BorderRadius.lg,
    },
    featureText: {
        fontSize: 14,
        fontWeight: '600',
    },
    actionButton: {
        width: '100%',
        borderRadius: BorderRadius.xl,
        overflow: 'hidden',
        ...Shadows.medium,
    },
    gradient: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 17,
        fontWeight: '800',
    },
    maybeLater: {
        marginTop: Spacing.lg,
        padding: 10,
    },
    maybeText: {
        fontSize: 14,
        fontWeight: '600',
    },
});
