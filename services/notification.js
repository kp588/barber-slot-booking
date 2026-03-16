import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

export async function registerForPushNotifications() {

  const { status } = await Notifications.requestPermissionsAsync();

  if (status !== 'granted') {
    alert('Notification permission denied');
    return;
  }

  const token = await Notifications.getExpoPushTokenAsync();

  console.log("Push Token:", token);

  return token;
}
