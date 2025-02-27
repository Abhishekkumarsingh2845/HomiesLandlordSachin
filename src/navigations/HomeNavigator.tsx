import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { StackNavigationProp } from '@react-navigation/stack';
import LeadManagement from '../screens/HomeScreen/LeadManagement';
import UserManagement from '../screens/HomeScreen/UserManagement';
import UserDetails from '../screens/HomeScreen/UserDetails';
import ManageProperty from '../screens/HomeScreen/ManageProperty/ManageProperty';

import AddUserScreen from '../screens/PaymentScreen/AddUserScreen';
import Complaints from '../screens/ComplaintDisputeScreen/Complaints'
import UserPayments from '../screens/PaymentScreen/UserPayments'
import Transaction from '../screens/PaymentScreen/Transaction'
import Disputes from '../screens/ComplaintDisputeScreen/Dispute'
import ComplaintRequest from '../screens/ComplaintDisputeScreen/ComplaintRequest';
import AddScreen from '../screens/ComplaintDisputeScreen/Add'
import Myproperty from '../screens/HomeScreen/Myproperty'
import PropertyLeaveRequest from '../screens/HomeScreen/PropertyLeaveRequest';
import Rejection from '../screens/HomeScreen/Rejection';
import RentedUser from '../screens/HomeScreen/RentedUser';
import Message from '../screens/ChatScreen/Message';
import Notification from '../screens/ChatScreen/notification';
import FoodMenu from '../screens/FoodScreen/FoodMenu'
import FoodAll from '../screens/FoodScreen/FoodAll';
import Property from '../components/Property';
import PropertyUser from '../screens/HomeScreen/ManageProperty/PropertyUser';
import PropertyRentedbyUser from '../screens/HomeScreen/PropertyRentedbyUser'


// Define the types for the stack navigator
export type AuthStackParamList = {
    LeadManagement: undefined;
    UserManagement: undefined;
    ManageProperty: undefined;
    UserDetails: undefined
    AddUserScreen: undefined;
    Complaints: undefined;
    UserPayments: undefined;
    Transaction: undefined;
    Disputes: undefined;
    ComplaintRequest: undefined;
    AddScreen: undefined;
    Myproperty: undefined;
    PropertyLeaveRequest: undefined;
    Rejection: undefined;
    RentedUser: undefined;
    Message: undefined;
    Notification:undefined;
    FoodMenu:undefined;
    FoodAll:undefined;
    PropertyUser:undefined;
    PropertyRentedbyUser:undefined
};

const Stack = createStackNavigator<AuthStackParamList>();

const HomeNavigator: React.FC = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="LeadManagement" component={LeadManagement} />
            <Stack.Screen name="UserManagement" component={UserManagement} />
            <Stack.Screen name="UserDetails" component={UserDetails} />
            <Stack.Screen name="PropertyUser" component={PropertyUser} />
            <Stack.Screen name="ManageProperty" component={ManageProperty} />
            <Stack.Screen name="AddUserScreen" component={AddUserScreen}/>
            <Stack.Screen name="Complaints" component={Complaints}/>
            <Stack.Screen name="UserPayments" component={UserPayments}/>
            <Stack.Screen name="Transaction" component={Transaction}/>
            <Stack.Screen name="Disputes" component={Disputes}/>
            <Stack.Screen name="ComplaintRequest" component={ComplaintRequest}/>
            <Stack.Screen name="AddScreen" component={AddScreen}/>
            <Stack.Screen name= "Myproperty" component={Myproperty}/>
            <Stack.Screen name= "PropertyLeaveRequest" component={PropertyLeaveRequest}/>
            <Stack.Screen name="Rejection" component={Rejection}/>
            <Stack.Screen name="RentedUser" component={RentedUser}/>
            <Stack.Screen name="Message" component={Message}/>
            <Stack.Screen name="Notification" component={Notification}/>
            <Stack.Screen name="FoodMenu" component={FoodMenu}/>
            <Stack.Screen name="FoodAll" component={FoodAll}/>
            <Stack.Screen name="PropertyRentedbyUser" component={PropertyRentedbyUser}/>

        </Stack.Navigator>
    );
};

export default HomeNavigator;
