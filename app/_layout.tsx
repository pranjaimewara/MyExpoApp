

import { fontAssets } from '@/constants/fonts';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { initNotificationHandler } from '@/services/NotificationService';
import { setPushToken } from '@/src/redux/Slices/NotificationSlice';
import { store } from '@/src/redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StripeProvider } from '@stripe/stripe-react-native';
import * as Device from 'expo-device';
import { useFonts } from 'expo-font';
import * as Linking from 'expo-linking';
import * as Notifications from 'expo-notifications';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef } from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useDispatch } from 'react-redux';
SplashScreen.preventAutoHideAsync();

const STRIPE_PUBLISHABLE_KEY = 'pk_test_your_publishable_key_here';

function RootLayoutContent() {
  const colorScheme = useColorScheme();
  const notificationListener = useRef<any>(null);
  const responseListener = useRef<any>(null);
  const dispatch = useDispatch();

  const [fontsLoaded, fontsError] = useFonts(fontAssets);

  // 1. Splash screen handling
  useEffect(() => {
    if (fontsLoaded || fontsError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontsError]);

  // 2. Deep linking
  useEffect(() => {
    const getInitialURL = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        console.log('App opened from deep link:', initialUrl);
      }
    };

    getInitialURL(); 

    const subscription = Linking.addEventListener('url', (event) => {
      const { path, queryParams } = Linking.parse(event.url);
      console.log('Deep link received:', event.url);
      console.log('Path:', path);
      console.log('Query Params:', queryParams);
    });

    return () => subscription.remove();
  }, []);

  // 3. Load saved token + register new token
  useEffect(() => {
    async function init() {
      const storedToken = await AsyncStorage.getItem('pushToken');
      if (storedToken) {
        dispatch(setPushToken(storedToken));
      }

      const newToken = await registerForPushNotificationsAsync();
      if (newToken) {
        await AsyncStorage.setItem('pushToken', newToken);
        dispatch(setPushToken(newToken));
      }
    }
    init();
  }, [dispatch]);

  // 4. Notification listeners
  useEffect(() => {
    initNotificationHandler();
    setupNotifications();

    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  if (!fontsLoaded && !fontsError) {
    return null;
  }

  async function setupNotifications() {
    const token = await registerForPushNotificationsAsync();
    if (token) {
      dispatch(setPushToken(token));
    }

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log('Notification Received:', notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log('Notification Clicked:', response);
      });
  }

  async function registerForPushNotificationsAsync() {
    if (!Device.isDevice) {
      alert('Use a physical device to test Push Notifications');
      return null;
    }

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      alert('Permission required for notifications!');
      return null;
    }

    return (await Notifications.getExpoPushTokenAsync()).data;
  }

  return (
    <StripeProvider publishableKey={STRIPE_PUBLISHABLE_KEY}>
      <GestureHandlerRootView style={{ flex: 1,}}>
        

        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
          <Stack.Screen
            name="screens/ListDetails"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="screens/Settings"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="screens/Payment"
            options={{ headerShown: true }}
          />
        </Stack>
      </GestureHandlerRootView>
    </StripeProvider>
  );
}

export default function RootLayout() {
  return (
      <SafeAreaProvider>
        <Provider store={store}>
          <StatusBar
            barStyle="light-content"
            // backgroundColor="red"
          />
            <RootLayoutContent />
        </Provider>
      </SafeAreaProvider>
  );
}