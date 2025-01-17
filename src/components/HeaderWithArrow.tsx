import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView, Platform } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';
import { Img } from '../utils/ImagePath';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HeaderWithArrow = ({title}) => {
    const navigation = useNavigation();
       const insets = useSafeAreaInsets();
    return (
        <SafeAreaView style={{ backgroundColor: Color.white,paddingTop: insets.top }}>
            <View style={styles.enjoyContainer}>
                <TouchableOpacity onPress={() => navigation.navigate('HomeTabNavigator',{screen :'Home'})}>
                    <Image
                        style={styles.img}
                        source={Img.backBtn}
                    />
                </TouchableOpacity>
                <Text style={styles.enjoytext}>{title}</Text>
            </View>
        </SafeAreaView>
    )
}

export default HeaderWithArrow;

const styles = StyleSheet.create({
    img: {
        width: 24,
        height: 24,
        resizeMode: "contain",
        tintColor: Color.black,
        marginLeft: 10,
    },
    enjoyContainer: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10
    },
    enjoytext: {
        fontSize: 16,
        fontWeight: '500',
        color: Color.black,
        paddingHorizontal: 15,
        fontFamily: FontText.medium
    },
});