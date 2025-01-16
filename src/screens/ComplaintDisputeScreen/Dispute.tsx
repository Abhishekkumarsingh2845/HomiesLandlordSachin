import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Color } from '../../utils/colors'
import { Img } from '../../utils/ImagePath'
import LinearGradient from 'react-native-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FontText } from '../../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'
import PrimaryBtn from '../../components/PrimaryBtn'
import HomeNavigator from '../../navigations/HomeNavigator'
import RequestCard from '../../components/RequestCard'
import Disputecard from '../../components/DisputeCard'

const Disputes = () => {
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
                    paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                        onPress={() => navigation.goBack()}
                    >
                        <Image
                            source={Img.goback}
                            style={styles.menu}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>Dispute</Text>
                    </View>
                </View>
            </LinearGradient>

            <View style={{ marginTop: 25 }}>
                <TextInput
                    style={styles.input}
                    placeholder='Find Hostel'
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
            <Disputecard/>
            
            <View style={{ position: "absolute", bottom: 20, width: "100%", alignItems: "center" }}>
                <PrimaryBtn
                    txt="+Add"
                    destination="AddScreen"
                    clr={Color.white}
                    bgcolor={Color.primary}
                   
                />
            </View>
        </View>
    )
}

export default Disputes;

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        height: Platform.OS === 'android' ? 90 : 105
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
    img: {
        width: 61,
        height: 63,
        resizeMode: "cover"
    },
    itemContainer: {
        width: '100%',
        alignSelf: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#F0EBEB',
        borderRadius: 12,
        backgroundColor: Color.white,
        paddingVertical: 20,
        boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)'
    },
    nameRow: {
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between"
    },
    name: {
        fontSize: 14,
        fontWeight: '600',
        fontFamily: FontText.medium,
        lineHeight: 18,
        color: Color.black
    },
    image: {
        width: 16,
        height: 15,
        resizeMode: "contain",
        tintColor: '#101010'
    },
    row: {
        flexDirection: "row",
        justifyContent: 'space-between',
        width: '100%',
        marginVertical: 2
    },
    rowItem: {
        flexDirection: "row",
        alignItems: "center",
        width: '50%' // Take half of the available width
    },
    callImg: {
        width: 16,
        height: 16,
        resizeMode: "contain"
    },
    emailImg: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    },
    phone: {
        fontSize: 10,
        fontWeight: '400',
        fontFamily: FontText.light,
        lineHeight: 12,
        color: '#000',
        // marginLeft: 5
    },
    location: {
        width: 15,
        height: 15,
        resizeMode: "contain",
        tintColor: Color.black
    },
    imgContainer: {
        width: 53,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center'
    },
    textContainer: {
        flex: 1,
        paddingLeft: 15,
        justifyContent: 'space-between'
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
