import React from 'react';
import { Image, ImageBackground, Platform, PlatformColor, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Swiper from 'react-native-swiper';
import PrimaryBtn from '../../components/PrimaryBtn';
import { Img } from '../../utils/ImagePath';
import { Color } from '../../utils/colors';
import { deviceWidth, TopSpace } from '../../utils/utli';
import { FontText } from '../../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';

const Intro: React.FC = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={"transparent"} barStyle={'dark-content'} />
            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ alignSelf: 'flex-end', marginTop: 10 }}>
            <Text style={styles.skiptxt}>Skip</Text> 
            </TouchableOpacity>
          
            <Swiper
                containerStyle={{ alignSelf: "center", justifyContent: "center" }}
                style={styles.imgcontainer1}
                showsButtons={false}
                dotStyle={styles.dot}
                activeDotStyle={styles.activeDot}
                paginationStyle={styles.paginationStyle}
            >
                <ImageBackground source={Img.intro} style={styles.introimg} />
                <ImageBackground source={Img.intro} style={styles.introimg} />
                <ImageBackground source={Img.intro} style={styles.introimg} />
            </Swiper>
            <View style={{ width: '95%', alignSelf: "center" }}>
                <Text style={styles.letfind}>Let’s Find Your <Text style={[styles.letfind, { color: Color.black }]}>Sweet &</Text></Text>
            </View>

            <Text style={[styles.letfind, { color: Color.black }]}>Dream Place</Text>
            <View style={{width : '100%',alignSelf:"center",marginTop:5}}>
                <Text style={styles.getoptuty}>Get the opportunity to stay that you dream of</Text>
                <Text style={styles.getoptuty}>at an affordable price</Text>
            </View>

            <PrimaryBtn
                txt="Next"
                destination="Login"
                clr={Color.white}
                bgcolor={Color.primary}
                mgntop={Platform.OS === 'android' ? 40 : 30}
            />
            <View style={{ marginBottom: 50 }} />
        </View>
    );
};

export default Intro;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? TopSpace + 40 : TopSpace + 30,
        backgroundColor: Color.white,
    },
    skiptxt: {
        textAlign: 'right',
        fontWeight: '400',
        fontSize: 16,
        color: Color.skipcolor,
        marginBottom: 5,
        marginRight: 10
    },
    introimg: {
        // width: deviceWidth * 0.9,
        width:328,
        height: Platform.OS === 'android' ? 421 : 400,
        resizeMode: 'cover',
        alignSelf: "center",
    },
    activeDot: {
        backgroundColor: Color.primary,
    },
    imgcontainer1: {
        marginTop: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    letfind: {
        fontSize: 24,
        fontWeight: '700',
        color: Color.primary,
        letterSpacing: 3,
        textAlign: "center",
        fontFamily: FontText.bold,
        lineHeight: 33.6
    },
    dream: {
        fontSize: 26,
        fontWeight: '700',
        color: Color.primary,
        alignSelf: 'center',
        letterSpacing: 4,
    },
    getoptuty: {
        fontSize: 14,
        fontWeight: '400',
        color: Color.black,
        alignSelf: 'center',
        letterSpacing: 0.3,
        marginTop: 5,
        lineHeight: 19.6,
        fontFamily: FontText.light,
    },
    price: {
        fontSize: 16,
        fontWeight: '400',
        color: Color.black,
        alignSelf: 'center',
        letterSpacing: 0.3,
    },
    paginationStyle:{}
});
