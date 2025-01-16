import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackNavigationProp } from '@react-navigation/stack';
import LeadManagement from '../screens/HomeScreen/LeadManagement';
import UserManagement from '../screens/HomeScreen/UserManagement';
import UserDetails from '../screens/HomeScreen/UserDetails';
import ManageProperty from '../screens/HomeScreen/ManageProperty/ManageProperty';



// Define the types for the stack navigator
export type AuthStackParamList = {
    LeadManagement: undefined;
    UserManagement: undefined;
    UserDetails: undefined;
    ManageProperty: undefined;
};

const Stack = createStackNavigator<AuthStackParamList>();

const HomeNavigator: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="LeadManagement" component={LeadManagement} />
            <Stack.Screen name="UserManagement" component={UserManagement} />
            <Stack.Screen name="UserDetails" component={UserDetails} />
            <Stack.Screen name="ManageProperty" component={ManageProperty} />
        </Stack.Navigator>
    );
};

export default HomeNavigator;
