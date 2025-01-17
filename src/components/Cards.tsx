import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Color } from '../utils/colors'
import { Img } from '../utils/ImagePath'
import { FontText } from '../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'

const Cards = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <TouchableOpacity style={styles.item}
                    onPress={() => navigation.navigate('HomeNavigator', {
                        screen: 'Complaints',
                    })}
                >
                    <Image
                        source={Img.complaintt}
                        style={styles.leadIcon}
                    />
                    <Text style={styles.leadTxt}>Complaint</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item}
                    onPress={() => navigation.navigate('HomeNavigator', {
                        screen: 'Disputes',
                    })}
                 >
                    <Image
                        source={Img.dispute}
                        style={styles.leadIcon}
                    />
                    <Text style={styles.leadTxt}>Disputes</Text>
                </TouchableOpacity>
            </View>
            
        </View >
    )
}

export default Cards

const styles = StyleSheet.create({
    container: {
        backgroundColor: Color.white,
        elevation: 5,
        borderRadius: 12,
        width: "92%",
        height: 140,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        alignSelf: "center",

    },
    leadIcon: {
        width: 50,
        height: 50,
        resizeMode: "contain"
    },
    leadTxt: {
        fontFamily: FontText.medium,
        fontSize: 12,
        fontWeight: "500",
        textAlign: 'center',
        marginTop: 8,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        width: '100%',
        justifyContent: "space-around",
        paddingTop: 25,
    },
    item: {
        alignItems: "center",
        justifyContent: "center",
    },
    longText: {
        fontFamily: FontText.medium,
        fontSize: 12,
        fontWeight: "500",
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 18,
    },
});
