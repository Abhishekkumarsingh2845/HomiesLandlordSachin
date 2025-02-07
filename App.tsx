import React from 'react';
import { LogBox, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { FocusAwareStatusBar } from './src/utils/FocusAwareStatusBar';
import MainNavigation from './src/navigations/mainNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider } from 'react-redux';
import Store from './src/redux/store';
import Toast from 'react-native-toast-message';

if (__DEV__) {
  require("./ReactotronConfig");
}

const Drawer = createDrawerNavigator();

LogBox.ignoreAllLogs(true);

const App = () => {
  return (
    <Provider store={Store}>
      <NavigationContainer>
        <MainNavigation />
        <FocusAwareStatusBar
          barStyle={'light-content'}
          backgroundColor={'transparent'}
          translucent={true}
        />
      </NavigationContainer>
      <Toast />
    </Provider>
  );
};

export default App;
