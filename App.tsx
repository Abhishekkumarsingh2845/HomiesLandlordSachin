import React from 'react';
import { LogBox, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { FocusAwareStatusBar } from './src/utils/FocusAwareStatusBar';
import MainNavigation from './src/navigations/mainNavigator';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
LogBox.ignoreAllLogs(true);


const Drawer = createDrawerNavigator();

LogBox.ignoreAllLogs(true);

const App = () => {
  return (
    <NavigationContainer>
      <MainNavigation />
      <FocusAwareStatusBar barStyle={"light-content"} backgroundColor={'transparent'} translucent={true} />
    </NavigationContainer>


  );
};

export default App;
