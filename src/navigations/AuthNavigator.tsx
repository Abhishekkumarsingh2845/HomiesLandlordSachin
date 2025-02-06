import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackNavigationProp } from '@react-navigation/stack'; // For typing navigation props
import Splash from '../screens/Splash';
import Intro from '../screens/authScreen/Intro';
import Login from '../screens/authScreen/Login';
import OtpVerify from '../screens/authScreen/OtpVerify';
import LoginSignup from '../screens/authScreen/LoginSignup';
import SignUp from '../screens/authScreen/SignUp';


// Define the types for the stack navigator
export type AuthStackParamList = {
  Splash: undefined;
  Otpverify: undefined;
  Intro: undefined;
  Login: undefined;
  LoginSignup: undefined;
  SignUp: undefined;
};

const Stack = createStackNavigator<AuthStackParamList>(); // Type the Stack navigator

const authNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash" >
      <Stack.Screen name="Splash" component={Splash} options={{ gestureEnabled: false }} />
      <Stack.Screen name="Intro" component={Intro} options={{ gestureEnabled: false }} />
      <Stack.Screen name="Login" component={Login} options={{ gestureEnabled: false }} />
      <Stack.Screen name="LoginSignup" component={LoginSignup} options={{ gestureEnabled: false }} />
      <Stack.Screen name="Otpverify" component={OtpVerify} options={{ gestureEnabled: false }} />
      <Stack.Screen name="SignUp" component={SignUp} options={{ gestureEnabled: false }} />

    </Stack.Navigator>
  );
};

export default authNavigator;
