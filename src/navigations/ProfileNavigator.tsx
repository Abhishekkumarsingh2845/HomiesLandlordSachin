import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MyProfile from '../screens/ProfileScreen/MyProfile';



// Define the types for the stack navigator
export type AuthStackParamList = {
    MyProfile: undefined;

};

const Stack = createStackNavigator<AuthStackParamList>();

const ProfileNavigator: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MyProfile" component={MyProfile} />
        </Stack.Navigator>
    );
};

export default ProfileNavigator;
