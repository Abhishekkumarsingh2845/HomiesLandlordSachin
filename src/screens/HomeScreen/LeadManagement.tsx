import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Color } from '../../utils/colors'
import { Img } from '../../utils/ImagePath'
import LinearGradient from 'react-native-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FontText } from '../../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'

const LeadManagement = () => {
    const insets = useSafeAreaInsets();

    const data = [
        {
            id: 1,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            text: 'Asteria Hostel'
        },
        {
            id: 2,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            text: 'Asteria Hostel'
        },
        {
            id: 3,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            text: 'Asteria Hostel'
        },
        {
            id: 4,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            text: 'Asteria Hostel'
        },
    ]

    const rendetItem = (item: any) => {
        return (
            <View style={styles.itemContainer}>
                <View>
                    <View style={{ flexDirection: "row", paddingLeft: 15,alignItems:"center"}}>
                        <View>
                            <Image
                                source={item?.img}
                                style={styles.img}
                            />
                        </View>
                        <View>
                            <View style={{ flexDirection: "row", width: "90%" }}>
                                <View style={{ paddingHorizontal: 20 }}>
                                    <Text style={styles.name}>{item?.name}</Text>
                                </View>
                                <View style={{ marginLeft: 'auto' }}>
                                    <Image
                                        source={Img.heart}
                                        style={styles.image}
                                    />
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center', width: '80%', justifyContent: "space-around", marginVertical: 3 }}>
                                <View style={{ flexDirection: "row", alignItems: "center" }}>
                                    <Image
                                        source={Img.call}
                                        style={styles.callImg}
                                    />
                                    <Text style={styles.phone}>{item?.phone}</Text>
                                </View>
                                <View style={{}}>
                                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                                        <Image
                                            source={Img.email}
                                            style={styles.callImg}
                                        />
                                        <Text style={styles.phone}>{item?.email}</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={{ paddingHorizontal: 22 }}>
                                <View style={{ flexDirection: "row", alignItems: "center" }}>
                                    <Image
                                        source={Img.hotel}
                                        style={styles.hotelImg}
                                    />
                                    <Text style={[styles.hotelText, { paddingHorizontal: 5 }]}>Asteria Hostel</Text>
                                </View>
                            </View>
                        </View>

                    </View>

                </View>

            </View>
        )
    }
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
                    paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top
                        + 40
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
                        <Text style={styles.leadTxt}>Lead Request</Text>
                    </View>
                    <View style={{ marginLeft: "auto", flexDirection: "row", alignItems: "center" }}>
                        <Image
                            source={Img.heart}
                            style={[styles.setting, { marginRight: 10 }]}
                        />
                        <Image
                            source={Img.setting}
                            style={[styles.setting, { marginHorizontal: 10 }]}
                        />
                    </View>
                </View>
            </LinearGradient>
            <FlatList
                contentContainerStyle={{ marginHorizontal: 20, marginTop: 20 }}
                showsVerticalScrollIndicator={false}
                data={data}
                renderItem={({ item }) => rendetItem(item)}
                keyExtractor={(item) => item.id?.toString()}
                ItemSeparatorComponent={() => <View style={{
                    paddingVertical
                        : 13
                }} />}
            />
        </View>
    )
}

export default LeadManagement

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Color.white
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        // flex: 1,
        height: Platform.OS === 'android' ?  100 : 110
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
    itemContainer: {
        width: '100%',
        alignSelf: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#F0EBEB',
        borderRadius: 12,
        backgroundColor: Color.white,
        paddingVertical: 18,
        boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)'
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
    callImg: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    },
    phone: {
        fontSize: 10,
        fontWeight: '400',
        fontFamily: FontText.light,
        lineHeight: 12,
        color: '#0094FD'
    },
    hotelImg: {
        width: 15,
        height: 15,
        resizeMode: "contain"
    },
    hotelText: {
        fontSize: 10,
        fontWeight: '500',
        fontFamily: FontText.medium,
        // lineHeight: 12,
        color: Color.plctxtinpt
    }
})