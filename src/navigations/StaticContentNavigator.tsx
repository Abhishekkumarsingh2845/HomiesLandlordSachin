import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MyProfile from '../screens/ProfileScreen/MyProfile';
import PrivacyPolicy from '../screens/StaticContentScreen/PrivacyPolicy';
import AboutUs from '../screens/About';
import TermsCondition from '../screens/StaticContentScreen/Terms';
import Terms from '../screens/StaticContentScreen/Terms';
import Contact from '../screens/StaticContentScreen/Contact';
import Faq from '../screens/StaticContentScreen/Faq';



// Define the types for the stack navigator
export type AuthStackParamList = {
    PrivacyPolicy: undefined;
    AboutUs: undefined;
    Terms: undefined;
    Contact: undefined;
    Faq: undefined
};

const Stack = createStackNavigator<AuthStackParamList>();

const StaticContentNavigator: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
            <Stack.Screen name="AboutUs" component={AboutUs} />
            <Stack.Screen name="Terms" component={Terms} />
            <Stack.Screen name="Contact" component={Contact} />
            <Stack.Screen name="Faq" component={Faq} />
        </Stack.Navigator>
    );
};

export default StaticContentNavigator;
