import { Image, Platform, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import PrimaryTxtInp from '../../components/PrimaryTxtInp';
import PrimaryBtn from '../../components/PrimaryBtn';
import Account from '../../components/Account';
import { Color } from '../../utils/colors';
import { deviceHeight, TopSpace } from '../../utils/utli';
import { Img } from '../../utils/ImagePath';
import { FontText } from '../../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';

const SignUp = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <View style={{ paddingHorizontal: 20 }}>
                <SafeAreaView />

                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image source={Img.goback} style={styles.arrow} />
                </TouchableOpacity>
                <View style={{ marginTop: 20, marginBottom: 10 }}>
                    <Text style={styles.create}>Create your account</Text>
                    <Text style={styles.getthe}>
                        Get the opportunity to stay that you dream of at an affordable price
                    </Text>
                </View>

                <View style={styles.fullnm}>
                    <Text style={styles.txt}>Full Name*</Text>
                    <PrimaryTxtInp plchldtxt={'Abhishek'} mrgtop={5} plsTxtClr={'#737373'} />
                </View>
                <View style={styles.fullnm}>
                    <Text style={styles.txt}>Phone number*</Text>
                    <PrimaryTxtInp plchldtxt={'Enter your phone number'} mrgtop={5} plsTxtClr={'#737373'} />
                </View>
                <View style={styles.fullnm}>
                    <Text style={styles.txt}>Email</Text>
                    <PrimaryTxtInp plchldtxt={'Email id'} mrgtop={5} plsTxtClr={'#737373'} />
                </View>
                <View style={styles.fullnm}>
                    <Text style={styles.txt}>Location </Text>
                    <PrimaryTxtInp plchldtxt={'Enter your location'} mrgtop={5} plsTxtClr={'#737373'} />
                    <View style={styles.pinContainer}>
                        <Image
                            source={Img.location}
                            style={styles.location}
                        />
                    </View>
                </View>
            </View>
            <View style={styles.bottomContent}>
                <PrimaryBtn
                    txt={'Sign Up'}
                    bgcolor={Color.primary}
                    clr={Color.white}
                    destination={'LoginSignup'}

                />
                <Account
                    txt1={'Already Have an account ? '}
                    txt2={'Log In'}
                    dest={'Login'}
                    mgntop={10}
                />
            </View>



        </View>
    );
};

export default SignUp;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? TopSpace + 20 : null
    },
    arrow: {
        width: 25,
        height: 25,
        resizeMode: 'contain',
        marginTop: 10,
        tintColor: "#878787"
    },
    create:
    {
        fontFamily: FontText.bold,
        fontSize: 24,
        fontWeight: "700",
        lineHeight: 28,
        color: Color.black, marginTop: 15,

    },
    getthe:
    {
        fontFamily: FontText.light,
        fontSize: 14,
        fontWeight: "400",
        lineHeight: 19,
        color: "#787878", marginTop: 10
    },
    fullnm:
    {
        marginVertical: 10,
    },
    txt:
    {
        fontFamily: FontText.medium,
        fontSize: 15,
        fontWeight: "500",
        lineHeight: 20,
        color: Color.black
    },
    location: {
        width: 14,
        height: 20,
        resizeMode: "contain"
    },
    pinContainer: {
        position: "absolute",
        right: 10,
        top: 40
    },
    bottomContent: {
        position: "absolute",
        bottom: 25,
        width: '100%',
        alignSelf: "center"
    }
});