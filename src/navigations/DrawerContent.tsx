import React from 'react';
import { useDispatch,useSelector } from 'react-redux';

import { View, Text, Image, StyleSheet, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Img } from '../utils/ImagePath';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


import { AppDispatch, RootState, useAppSelector,  } from '../redux/store';

const DrawerContent = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    // const profiles = useSelector((state: RootState) => state.profile.userProfile);
    // console.log('profiless',profiles);
    

    const dispatch = useDispatch<AppDispatch>();

    const handleLogout = () => {
        navigation.dispatch(DrawerActions.closeDrawer());
        setTimeout(() => {
            navigation.navigate('HomeTabNavigator', {
                screen: 'Home',
                params: { isFromlogOut: true }
            });

        }, 300);
    }


    return (
        <SafeAreaView style={styles.container}>
            {/* Drawer Header */}
            <View style={[styles.header, { paddingTop: Platform.OS === 'ios' ? insets.top + 5 : insets.top + 10 }]}>
                <Image source={Img.profileImg} style={styles.headerImage} />
                <View style={{ marginHorizontal: 10, marginVertical: 10 }}>
                    <View>
                      {/* {profiles && (
                        <>
                            <Text style={styles.profileName}>{profiles?.phone}Daniela Chikitani</Text>
                            <Text style={[styles.profileEmail, { paddingTop: 5 }]}>{profiles?.gmail}daniela@gmail.com</Text>
                        </>
                    
                    )} */}
                    </View>
                    <TouchableOpacity
                        style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}
                        onPress={() => navigation.navigate('ProfileNavigator', { screen: 'MyProfile' })}
                    >
                        <Text style={styles.viewProfile}>View Profile</Text>
                        <View style={{ marginHorizontal: 10 }}>
                            <Image source={Img.rightArr} style={styles.rightArrow} />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Drawer Items */}
            <TouchableOpacity
                style={styles.drawerItem}
                onPress={() => navigation.navigate('StaticContentNavigator', { screen: 'PrivacyPolicy' })}
            >
                <View style={styles.itemIconConatiner}>
                    <Text style={styles.drawerItemText}>Privacy Policy</Text>
                    <View style={{ marginLeft: "auto" }}>
                        <Image
                            source={Img.rightIcon}
                            style={styles.rightIcon}
                        />
                    </View>
                </View>
                <View style={styles.emptyBorderContainer} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.drawerItem}
                onPress={() => navigation.navigate('StaticContentNavigator', { screen: 'AboutUs' })}
            >
                <View style={styles.itemIconConatiner}>
                    <Text style={styles.drawerItemText}>About us </Text>
                    <View style={{ marginLeft: "auto" }}>
                        <Image
                            source={Img.rightIcon}
                            style={styles.rightIcon}
                        />
                    </View>
                </View>
                <View style={styles.emptyBorderContainer} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.drawerItem}
                onPress={() => navigation.navigate('StaticContentNavigator', { screen: 'Terms' })}
            >
                <View style={styles.itemIconConatiner}>
                    <Text style={styles.drawerItemText}>Terms & Conditions</Text>
                    <View style={{ marginLeft: "auto" }}>
                        <Image
                            source={Img.rightIcon}
                            style={styles.rightIcon}
                        />
                    </View>
                </View>
                <View style={styles.emptyBorderContainer} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.drawerItem}
                onPress={() => navigation.navigate('StaticContentNavigator', { screen: 'Contact' })}
            >
                <View style={styles.itemIconConatiner}>
                    <Text style={styles.drawerItemText}>Contact Us </Text>
                    <View style={{ marginLeft: "auto" }}>
                        <Image
                            source={Img.rightIcon}
                            style={styles.rightIcon}
                        />
                    </View>
                </View>
                <View style={styles.emptyBorderContainer} />
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.drawerItem}
                // onPress={() => {
                // navigation.reset({
                //     index: 0, 
                //     routes: [{ name: 'AuthNavigator', params: { screen: 'Login'}}],  
                // });


                // }}
                onPress={handleLogout}
            >
                <View style={styles.itemIconConatiner}>
                    <Text style={styles.drawerItemText}>Logout </Text>
                </View>
            </TouchableOpacity>
        </SafeAreaView >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    header: {
        paddingVertical: 20,
        paddingHorizontal: 10,
        backgroundColor: Color.white,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10
    },
    headerImage: {
        width: 80,
        height: 80,
        resizeMode: 'contain'
    },
    headerText: {
        color: '#fff',
        fontSize: 20,
        marginTop: 10,
    },
    drawerItem: {
        paddingVertical: 15,
        paddingHorizontal: 20,
    },
    drawerItemText: {
        fontSize: 16,
        fontWeight: "500",
        fontFamily: FontText.medium,
        color: Color.black,
        lineHeight: 24
    },
    profileName: {
        fontSize: 14,
        fontWeight: "600",
        fontFamily: FontText.medium,
        color: Color.black,
        lineHeight: 18
    },
    profileEmail: {
        fontSize: 12,
        fontWeight: "400",
        fontFamily: FontText.light,
        color: Color.clr73,
        lineHeight: 12
    },
    viewProfile: {
        fontSize: 10,
        fontWeight: "400",
        fontFamily: FontText.light,
        color: Color.black,
        lineHeight: 20
    },
    rightArrow: {
        width: 15,
        height: 15,
        resizeMode: "contain"
    },
    viewConatiner: {
        flexDirection: "row",
        alignItems: "center"
    },
    rightIcon: {
        width: 24,
        height: 24,
        resizeMode: "contain",
    },
    itemIconConatiner: {
        flexDirection: "row",
        alignItems: "center",
        paddingBottom: 15
    },
    emptyBorderContainer: {
        borderBottomColor: '#D9D9D9',
        borderBottomWidth: 1
    }
});

export default DrawerContent;
