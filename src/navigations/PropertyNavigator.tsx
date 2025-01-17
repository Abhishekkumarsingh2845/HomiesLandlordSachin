import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MyProfile from '../screens/ProfileScreen/MyProfile';
import Createproperty from '../screens/HomeScreen/ManageProperty/Createproperty';
import PropertyDetail from '../screens/HomeScreen/ManageProperty/PropertyDetail';
import AddSubLandLord from '../screens/HomeScreen/ManageProperty/AddSubLandLord';
import EditProperty from '../screens/HomeScreen/ManageProperty/EditProperty';

// Define the types for the stack navigator
export type AuthStackParamList = {
    Createproperty: undefined;
    ManageProperty : undefined;
    PropertyDetail: undefined;
    AddSubLandLord : undefined;
    EditProperty : undefined
};

const Stack = createStackNavigator<AuthStackParamList>();

const PropertyNavigator: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Createproperty" component={Createproperty} />
            <Stack.Screen name="PropertyDetail" component={PropertyDetail} />
            <Stack.Screen name="AddSubLandLord" component={AddSubLandLord} />
            <Stack.Screen name="EditProperty" component={EditProperty} />
        </Stack.Navigator>
    );
};

export default PropertyNavigator;
