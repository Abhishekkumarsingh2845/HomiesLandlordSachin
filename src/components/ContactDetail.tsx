import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FontText } from '../utils/CustomFont';
import RenderHTML from 'react-native-render-html';


const ContactDetail = ({ title, message, imageSource, contactInfo }) => {
    console.log("titleee", title, message, contactInfo);

    return (
        <View style={styles.container}>
            {/* Dynamic Title */}
            {/* <Text style={styles.title}>{title}</Text> */}

            {/* Dynamic Message and Image */}
            <View style={[styles.msgcontainer, { width: '100%' }]}>
                <View style={{ width: Platform.OS === 'android' ? '88%' : '85%' }}>
                    {/* <Text style={styles.msgtxt}>{message}</Text> */}
                    <RenderHTML
                        source={{ html: message }}
                        systemFonts={['CormorantGaramond-Regular']}
                        ignoredStyles={['fontFamily', 'color', 'fontSize']}
                        tagsStyles={{
                            // p: {
                            //     ...FontText.regular,
                            //     ...styles.msgtxt,
                            // },
                            p: {
                                ...FontText.regular,
                                ...styles.text,
                                // Force styles if needed
                                fontFamily: 'CormorantGaramond-Regular !important',
                                color: '#000000 !important', // Example color
                                fontSize: 14,
                                padding: 0
                            },
                        }}
                    />
                </View>

                {/* <View style={{ marginLeft: "auto", marginRight: 10 }}>
                    <Image source={imageSource} style={styles.img} />
                </View> */}

            </View>

            {/* Dynamic Contact Information */}
            <Text style={styles.detailinfo}>{contactInfo}</Text>

        </View>
    );
};

export default ContactDetail;

const styles = StyleSheet.create({
    container: {
        marginTop: 25,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    msgcontainer: {
        marginTop: 5,
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    img: {
        width: 40,
        height: 40,
        resizeMode: "contain"
    },
    title: {
        fontSize: 14,
        fontFamily: FontText.medium,
        lineHeight: 24,
        color: '#000000',
        fontWeight: '500'
    },
    msgtxt: {
        letterSpacing: 0.5,
        fontSize: 14,
        fontFamily: FontText.bold,
        lineHeight: 16,
        color: '#000',
        fontWeight: '400'
    },
    detailinfo: {
        marginTop: 5,
        fontSize: 14,
        fontFamily: FontText.medium,
        lineHeight: 24,
        color: '#000000',
        fontWeight: '400'
    },
    text: {
        fontSize: 12,
        lineHeight: 22,
        fontFamily: FontText.light,
        color: '#7D7D7D',
      },
});