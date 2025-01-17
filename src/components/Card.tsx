import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Color } from '../utils/colors'
import { Img } from '../utils/ImagePath'
import { FontText } from '../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'

const Card = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <TouchableOpacity style={styles.item}
                    onPress={() => navigation.navigate('HomeNavigator', {
                        screen: 'LeadManagement',
                    })}
                >
                    <Image
                        source={Img.lead}
                        style={styles.leadIcon}
                    />
                    <Text style={styles.leadTxt}>Lead management</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.item}
                    onPress={() => navigation.navigate('HomeNavigator', {
                        screen: 'UserManagement',
                    })}
                >
                    <Image
                        source={Img.user}
                        style={styles.leadIcon}
                    />
                    <Text style={styles.leadTxt}>User management</Text>
                </TouchableOpacity>
            </View>
            <View style={[styles.content, { marginVertical: 10 }]}>
                <TouchableOpacity style={styles.item}
                 onPress={() => navigation.navigate('HomeNavigator', {
                    screen: 'ManageProperty',
                })}
                >
                    <Image
                        source={Img.create}
                        style={styles.leadIcon}
                    />
                    <View>
                        <Text style={styles.longText}>Manager & Create{"\n"}Property</Text>
                    </View>
                    
                </TouchableOpacity>
                <TouchableOpacity style={styles.item}
                onPress={() => navigation.navigate('HomeNavigator', {
                        screen: 'Myproperty',
                    })}
                    >
                
                    <Image
                        source={Img.property}
                        style={styles.leadIcon}
                    />
                    <Text style={styles.leadTxt}>My Property</Text>
                </TouchableOpacity>
            </View>
        </View >
    )
}

export default Card

const styles = StyleSheet.create({
    container: {
        backgroundColor: Color.white,
        elevation: 5,
        borderRadius: 12,
        width: "92%",
        height: 244,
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
