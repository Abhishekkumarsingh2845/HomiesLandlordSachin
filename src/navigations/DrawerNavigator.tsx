import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import HomeTabNavigator from './HomeTabNavigator'; 

const Drawer = createDrawerNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        <Drawer.Screen name="Home" component={HomeTabNavigator} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default App;
