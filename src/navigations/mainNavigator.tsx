import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import HomeTabNavigator from './HomeTabNavigator';
import HomeNavigator from './HomeNavigator';
import LeadManagement from '../screens/HomeScreen/LeadManagement';
const Stack = createStackNavigator();


const MainNavigation = () => {
    return (

        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='HomeTabNavigator'>
            <Stack.Screen name="AuthNavigator" component={AuthNavigator} />
            <Stack.Screen name="HomeTabNavigator" component={HomeTabNavigator} />
            <Stack.Screen name="HomeNavigator" component={HomeNavigator} />
        </Stack.Navigator>

    );
};

export default MainNavigation;