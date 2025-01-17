import { Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Color } from '../../../utils/colors';
import LinearGradient from 'react-native-linear-gradient';
import { Img } from '../../../utils/ImagePath';
import { useNavigation } from '@react-navigation/native';
import { FontText } from '../../../utils/CustomFont';
import FindProperty from '../../../components/FindProperty';
import PrimaryBtn from '../../../components/PrimaryBtn';

const ManageProperty = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={'transparent'}
                barStyle={'light-content'}
                translucent={true}
            />
            <LinearGradient colors={['#010101', '#484848']}
                style={styles.linearGradient}>
                <View style={[styles.header, {
                    paddingTop: Platform.OS === 'ios' ? insets.top + 10 : insets.top + 30
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                        // onPress={() => navigation.navigate('HomeNavigator', {
                        //     screen: 'home',
                        // })}
                        onPress={() => navigation.goBack()}
                    >
                        <Image
                            source={Img.goback}
                            style={styles.menu}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>Manage Property</Text>
                    </View>
                    <View style={{ marginLeft: "auto", flexDirection: "row", alignItems: "center" }}>

                        <Image
                            source={Img.bell}
                            style={[styles.setting, { marginHorizontal: 10 }]}
                        />
                    </View>
                </View>
            </LinearGradient>
            <View style={{ marginTop: 25 }}>
                <TextInput
                    style={styles.input}
                    placeholder='Find Property'
                />
                <View style={styles.absView}>
                    <Image
                        source={Img.search}
                        style={{ width: 24, height: 24, resizeMode: "contain" }}
                    />
                </View>
                <View style={styles.filtView}>
                    <Image
                        source={Img.filter}
                        style={{ width: 24, height: 24, resizeMode: "contain" }}
                    />
                </View>
            </View>
            <FindProperty />
            <View>
                <PrimaryBtn
                    txt={'+ Create Property'}
                    destination={{ screen: 'PropertyNavigator', params: { screen: 'Createproperty' } }}
                    clr={Color.white}
                    bgcolor={Color.primary}
                    mgnBtm={30}
                />
            </View>
        </View>
    )
}

export default ManageProperty

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        // flex: 1,
        height: Platform.OS === 'android' ? 100 : 110
    },
    menu: {
        width: 24,
        height: 24,
        resizeMode: "contain",
        tintColor: Color.white
    },
    leadTxt: {
        fontSize: 16,
        fontWeight: '700',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: '#F1F1F1'
    },
    setting: {
        width: 20,
        height: 20,
        resizeMode: "contain"
    },
    img: {
        width: 53,
        height: 56,
        resizeMode: "contain"
    },
    input: {
        width: '90%',
        paddingVertical: 20,
        alignSelf: "center",
        backgroundColor: Color.white,
        borderRadius: 12,
        fontSize: 14,
        fontFamily: FontText.regular,
        fontWeight: '400',
        letterSpacing: 0.2,
        paddingLeft: 40
    },
    absView: {
        position: "absolute",
        left: 30,
        top: 18
    },
    filtView: {
        position: "absolute",
        right: 30,
        top: 18
    }
})