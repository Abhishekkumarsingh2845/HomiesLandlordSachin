import React, { useEffect } from 'react';
import { BackHandler, LogBox, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { FocusAwareStatusBar } from './src/utils/FocusAwareStatusBar';
import MainNavigation from './src/navigations/mainNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider } from 'react-redux';
import Store from './src/redux/store';
import Toast from 'react-native-toast-message';
import ErrorBoundary from './src/utils/ErrorBoundary';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import { getMessaging } from '@react-native-firebase/messaging';
import { notificationFunction } from './src/utils/utli';
import { requestUserPermissionForNotification } from './src/notification';

if (__DEV__) {
  require("./ReactotronConfig");
}

const Drawer = createDrawerNavigator();

LogBox.ignoreAllLogs(true);

const App = () => {

  useEffect(() => {
    // Function to handle the back button press
    const backAction = () => {
      return true;
    };
    BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', backAction);
    };
  }, []);

  useEffect(() => {
    requestUserPermissionForNotification();
    // getToken();
  }, [])

  useEffect(() => {
    const unsubscribe = getMessaging().onMessage(async remoteMessage => {
      console.log('remoteMessage', remoteMessage);
      // Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
      notificationFunction(remoteMessage)
    });

    return unsubscribe;
  }, []);

  async function requestUserPermission() {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) {
      // console.log('Permission settings:', settings);
    } else {
      console.log('User declined permissions');
    }
  }

  useEffect(() => {
    // notificaion permission check
    requestUserPermission();
  }, [])


  return (
    <Provider store={Store}>
      {/* <ErrorBoundary> */}
      <NavigationContainer>
        <MainNavigation />
        <FocusAwareStatusBar
          barStyle={'light-content'}
          backgroundColor={'transparent'}
          translucent={true}
        />
      </NavigationContainer>
      {/* </ErrorBoundary> */}
      <Toast />
    </Provider>
  );
};

export default App;
