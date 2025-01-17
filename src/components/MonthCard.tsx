import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { FontText } from '../utils/CustomFont'
import { Img } from '../utils/ImagePath'
import { Color } from '../utils/colors'
import { ScrollView } from 'react-native-gesture-handler'

const MonthCard = () => {
    const data = [
        {
            id: 1,
            title: 'Rent paid Successful',
            room:'08 Aug, 2024, 11:49 AM',
            time: 'Payment with UPI',

            img: Img.Profileicon
        },
        {
            id: 2,
            title: 'Rent paid Successful',
            room:'08 Aug, 2024, 11:49 AM',
            time: 'Payment with Cash',
            img: Img.Profileicon

        },
        {
            id: 3,
            title: 'Rent paid Successful',
            room:'08 Aug, 2024, 11:49 AM',
            time: 'Payment with Cash',
            img: Img.Profileicon
        },
        
    ]

    const renderItem = (item: any) => {
        return (
            <View style={styles.itemContainer}>
                <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 10 }}>
                    <View>
                        <Image
                            source={item?.img}
                            style={styles.img}
                        />

                    </View>
                    <View style={{ justifyContent: "center", paddingLeft: 15 }}>
                        <Text style={styles.name}>{item?.title}</Text>
                        <Text style={styles.name}>{item?.room}</Text>
                        <Text style={styles.name}>{item?.time}</Text>

                    </View>
                </View>

            </View>
        )
    }

    return (
        
        <FlatList
            showsVerticalScrollIndicator={false}
            data={data}
            renderItem={({ item }) => renderItem(item)}
            keyExtractor={(item) => item.id?.toString()}
            ItemSeparatorComponent={() => <View style={{
                paddingVertical: 10
            }} />}
            ListFooterComponent={() => <View style={{ height: 50 }} />}
        />
    )
}

export default MonthCard

const styles = StyleSheet.create({
    itemContainer: {
        width: '90%',
        alignSelf: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#F0EBEB',
        borderRadius: 12,
        backgroundColor: Color.white,
        paddingVertical: 15,
        boxShadow: '0px 1px 0px rgba(240, 235, 235, 1)'

    },
    item: {
        padding: 10,
        width: 38,
        height: 38,
        backgroundColor: '#FFC800',
        borderRadius: 50
    },
    name: {
        fontSize: 12,
        fontFamily: FontText.light,
        fontWeight: '400',
        lineHeight: 16,
        color: '#101010',
        justifyContent: "center"
    },
    title: {
        fontSize: 14,
        fontFamily: FontText.medium,
        fontWeight: '500',
        lineHeight: 18,
        color: '#101010',
    },
    amt: {
        fontSize: 14,
        fontFamily: FontText.medium,
        fontWeight: '400',
        lineHeight: 16
    },
    img: {
        width: 38,
        height: 38,
        resizeMode: "contain"
    }

})