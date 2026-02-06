import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
});

export const getNotificationPermission = async () => {
    if (Platform.OS === 'web') return 'granted';
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }
    return finalStatus;
};

export const scheduleHabitReminder = async (habitId: string, habitName: string, timeString: string) => {
    if (Platform.OS === 'web') return;

    const status = await getNotificationPermission();
    if (status !== 'granted') return;

    const [hours, minutes] = timeString.split(':').map(Number);

    await Notifications.scheduleNotificationAsync({
        identifier: `habit-${habitId}`,
        content: {
            title: 'Habit Reminder 🚀',
            body: `It's time for: ${habitName}`,
            data: { habitId },
            sound: true,
        },
        trigger: {
            hour: hours,
            minute: minutes,
            repeats: true,
        } as Notifications.NotificationTriggerInput,
    });
};

export const scheduleIntervalReminder = async (habitId: string, habitName: string, intervalHours: number) => {
    if (Platform.OS === 'web') return;

    const status = await getNotificationPermission();
    if (status !== 'granted') return;

    await Notifications.scheduleNotificationAsync({
        identifier: `habit-${habitId}`,
        content: {
            title: 'Keep it going! 🔥',
            body: `Progress check for: ${habitName}`,
            data: { habitId },
            sound: true,
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds: intervalHours * 3600,
            repeats: true,
        },
    });
};

export const cancelHabitReminder = async (habitId: string) => {
    if (Platform.OS === 'web') return;
    await Notifications.cancelScheduledNotificationAsync(`habit-${habitId}`);
};
