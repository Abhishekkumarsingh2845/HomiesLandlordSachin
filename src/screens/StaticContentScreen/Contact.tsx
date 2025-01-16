import { Image, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Img } from '../../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import ContactDetail from '../../components/ContactDetail';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Color } from '../../utils/colors';
import { FontText } from '../../utils/CustomFont';

const Contact = () => {
    const navigation = useNavigation();
      const insets = useSafeAreaInsets();
    return (
        <View style={styles.container}>
            {/* <SafeAreaView /> */}
            <StatusBar  barStyle={'light-content'} translucent={true}/>
            <LinearGradient colors={['#010101', '#484848']}
                style={styles.linearGradient}>
                <View style={[styles.header, {
                    paddingTop: Platform.OS === 'ios' ? insets.top + 10 : insets.top + 30
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                        onPress={() => navigation.navigate('HomeTabNavigator',{screen : 'Home'})}
                    >
                        <Image
                            source={Img.goback}
                            style={styles.menu}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>Rate & Review</Text>
                    </View>
                </View>
            </LinearGradient>
            <View style={styles.subcontainer}>
                <ContactDetail
                    title="We’re Here to Help!"
                    message={
                        'If you need assistance or have any\nquestions, please reach out to us using \none of the options below'
                    }
                    imageSource={Img.help}
                />
                <ContactDetail
                    title="Call Us"
                    message={
                        'Connect with our support team directly for immediate assistance'
                    }
                    imageSource={Img.phone}
                    contactInfo="+1 80 80 8888 001"
                />
                <ContactDetail
                    title="We’re Here to Help!"
                    message={
                        'Connect with our support team directly for immediate assistance'
                    }
                    imageSource={Img.mail}
                    contactInfo="admin@gmail.com"
                />
                {/* <LogoutModal /> */}
            </View>
        </View>
    );
};

export default Contact;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F1F1',
    },
    subcontainer: {
        paddingHorizontal: 15,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
      },
      linearGradient: {
        height: 100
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
});