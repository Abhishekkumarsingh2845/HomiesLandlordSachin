import React, { useEffect, useRef } from 'react';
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
import appsFlyer from 'react-native-appsflyer';
import { Platform } from 'react-native';
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const MainNavigation = () => {

    // console.log("--GLOCAL STORE STATE---->", Store.getState());
    const navigationRef = useRef();

    useEffect(() => {
        const onAppOpenAttributionCanceller = appsFlyer.onAppOpenAttribution((res) => {
            console.log("onAppOpenAttributionCanceller------>", res);
        });
        appsFlyer.initSdk(
            {
                devKey: 'jM5UQCpNnhNqvHx6LV9S6h',
                isDebug: true,
                appId: '6740557794',
                onInstallConversionDataListener: true,
                onDeepLinkListener: true,
                timeToWaitForATTUserAuthorization: 10,
            },
            () => {
                appsFlyer.setAppInviteOneLinkID('6E3a', () => {
                    console.log('Appsflyer ->>>>second init');
                });
            },
            error => {
                console.error('❌ Error initializing AppsFlyer SDK:---->>>first', error);
            },
        );

        const deepLinkCanceller = appsFlyer.onDeepLink((linkData: any) => {
            console.log("deepLinkCanceller------>", linkData);

            const deepLinkStatus = linkData?.deepLinkStatus;
            const status = linkData?.status;
            const finalDeepLinkValue = linkData?.data?.deep_link_value;

            console.log('🔗 Full Deep link payload:', linkData);
            console.log('🔗 deep_link_value:', finalDeepLinkValue);
            console.log('📡 Status:', deepLinkStatus, '→', status);

            if (
                finalDeepLinkValue?.startsWith('post/') &&
                deepLinkStatus === 'FOUND' &&
                status === 'success' &&
                navigationRef.isReady()
            ) {
                const postId = finalDeepLinkValue.split('/')[1];

                navigationRef.reset({
                    index: 0,
                    routes: [
                        {
                            name: 'BottomNavigation',
                        },
                        {
                            name: 'NewsDetail',
                            params: {
                                item: {
                                    item: {
                                        data: {
                                            _id: postId,
                                        },
                                    },
                                    toFetch: true,
                                },
                            },
                        },
                    ],
                });
            } else {
                console.warn('⚠️ Deep link not valid or not handled.');
            }
        });


        appsFlyer.initSdk(
            {
                devKey: 'QUdwFKqbAbAXSbUZQVcNFg',
                isDebug: true,
                appId: '6740557794',
                onInstallConversionDataListener: true,
                onDeepLinkListener: true,
                timeToWaitForATTUserAuthorization: 10,
                manualStart: true,
            },
            () => {
                appsFlyer.setAppInviteOneLinkID('6E3a', () => {
                    console.log('third init');
                });
                if (Platform.OS === 'android') {
                    console.log("11");
                    appsFlyer.performOnDeepLinking(); // 👈 Resolve deep link before starting
                }

                // After you're ready to send launch event
                appsFlyer.startSdk();
            },

            error => {
                console.error('❌ Error initializing AppsFlyer SDK:', error);
            },
        );

        return () => {
            deepLinkCanceller?.();
        };
    }, []);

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