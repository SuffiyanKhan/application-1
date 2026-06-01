import * as Notifications from 'expo-notifications';
import { Button, View } from 'react-native';

export default function NotificationScreen() {

  // Permission maango
  const permissionLo = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      alert('Permission nahi mili!');
    }
  };

  // Abhi notification bhejo
  const notificationBhejo = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '👋 Hello Bhai!',
        body: 'Yeh ek test notification hai',
      },
      trigger: null, // null = abhi bhejo
    });
  };

  // 5 second baad notification
  const baadMeinBhejo = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '⏰ 5 Second Baad!',
        body: 'Yeh delayed notification hai',
      },
      trigger: { seconds: 5 },
    });
  };

  return (
    <View>
      <Button title="Permission Lo" onPress={permissionLo} />
      <Button title="Abhi Bhejo" onPress={notificationBhejo} />
      <Button title="5 Sec Baad Bhejo" onPress={baadMeinBhejo} />
    </View>
  );
}