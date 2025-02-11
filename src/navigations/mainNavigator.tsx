import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import HomeTabNavigator from './HomeTabNavigator';
import HomeNavigator from './HomeNavigator';
import LeadManagement from '../screens/HomeScreen/LeadManagement';
import { createDrawerNavigator } from '@react-navigation/drawer';
import DrawerContent from './DrawerContent';
import ProfileNavigator from './ProfileNavigator';
import StaticContentNavigator from './StaticContentNavigator';
import PropertyNavigator from './PropertyNavigator';
import Store from '../redux/store';
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const MainNavigation = () => {

    // console.log("--GLOCAL STORE STATE---->", Store.getState());

    return (

        <Drawer.Navigator
            initialRouteName='AuthNavigator'
            screenOptions={{
                headerShown: false,
                swipeEnabled: false, 
            }}
            drawerContent={() => <DrawerContent />}
        >
            <Drawer.Screen name="AuthNavigator" component={AuthNavigator} />
            <Drawer.Screen name="HomeTabNavigator" component={HomeTabNavigator} />
            <Stack.Screen name="HomeNavigator" component={HomeNavigator} />
            <Stack.Screen name="ProfileNavigator" component={ProfileNavigator} />
            <Stack.Screen name="StaticContentNavigator" component={StaticContentNavigator} />
            <Stack.Screen name="PropertyNavigator" component={PropertyNavigator} />
        </Drawer.Navigator>

    );
};

export default MainNavigation;