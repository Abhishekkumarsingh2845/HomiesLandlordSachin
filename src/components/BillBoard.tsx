import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { FontText } from '../utils/CustomFont'
import { Img } from '../utils/ImagePath'
import { Color } from '../utils/colors'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'

const BillBoard = (notification: any) => {

    const calculateTimeSince = (timestamp: any) => {
        const now = new Date();
        const updatedAt = new Date(timestamp);
        const differenceInMilliseconds = now - updatedAt;

        const differenceInSeconds = Math.floor(differenceInMilliseconds / 1000);
        const differenceInMinutes = Math.floor(differenceInSeconds / 60);
        const differenceInHours = Math.floor(differenceInMinutes / 60);
        const differenceInDays = Math.floor(differenceInHours / 24);
        const differenceInWeeks = Math.floor(differenceInDays / 7);
        const differenceInMonths = Math.floor(differenceInDays / 30);

        if (differenceInSeconds < 0) {
            return "Just now";
        } else if (differenceInSeconds === 0) {
            return "Just now";
        } else if (differenceInSeconds < 60) {
            return `${differenceInSeconds} sec ago`;
        } else if (differenceInMinutes < 60) {
            return `${differenceInMinutes} min ago`;
        } else if (differenceInHours < 24) {
            return `${differenceInHours} h ago`;
        } else if (differenceInDays < 7) {
            return `${differenceInDays} days ago`;
        } else if (differenceInWeeks < 4) {
            return `${differenceInWeeks} week ago`;
        } else {
            return `${differenceInMonths} months ago`;
        }
    };

    const renderItem = (item: any) => {
        return (
            <View style={styles.itemContainer}>
                <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 10 }}>
                    <View style={{ justifyContent: "center", alignSelf: "center" }}>
                        <Image
                            source={require('../assets/Icons/homieLogo.png')}
                            style={styles.img}
                        />

                    </View>
                    <View style={{ justifyContent: "center", paddingLeft: 15 }}>
                        <Text style={styles.title}>{item?.title}</Text>
                        <Text style={[styles.name,{width:"100%",flexWrap:"wrap"}]}>{item?.message}</Text>
                    </View>
                    <View style={{ marginLeft: "auto", marginRight: 10 }}>
                        <Text style={[styles.content, { textAlign: "right" }]}>{calculateTimeSince(item?.createdAt)}</Text>
                    </View>
                </View>

            </View>
        )
    }

    return (
        <FlatList
            style={{ marginTop: 10 }}
            showsVerticalScrollIndicator={false}
            data={notification?.notification}
            renderItem={({ item }) => renderItem(item)}
            keyExtractor={(item) => item.id?.toString()}
            ItemSeparatorComponent={() => <View style={{
                paddingVertical: 10
            }} />}
            ListFooterComponent={() => <View style={{ height: 50 }} />}
        />
    )
}

export default BillBoard

const styles = StyleSheet.create({
    itemContainer: {
        width: '90%',
        alignSelf: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#F0EBEB',
        borderRadius: 12,
        backgroundColor: Color.white,
        paddingVertical: 5,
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
        fontSize: 12,
        fontFamily: FontText.medium,
        fontWeight: '400',
        lineHeight: 16
    },
    img: {
        width: 45,
        height: 45,
        resizeMode: "contain",
        borderRadius: 50,
        tintColor: Color.black
    },
    content: {
        fontFamily: FontText.regular,
        fontSize: 14, lineHeight: 28,
        fontWeight: "400", color: Color.inactiveClr
    }
})