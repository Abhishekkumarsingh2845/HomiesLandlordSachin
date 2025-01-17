import { FlatList, Image, Platform, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Img } from '../utils/ImagePath'
import { FontText } from '../utils/CustomFont'
import { Color } from '../utils/colors'

const MonthlySummary = () => {
    const data = [
        {
            id: 1,
            number: 8,
            desc: 'Today’s Leads',
            img: Img.collection
        },
        {
            id: 2,
            number: '₹25000',
            desc: 'Rent collection',
            img: Img.collection
        },
        {
            id: 3,
            number: '₹25',
            desc: 'Rent collection',
            img: Img.collection
        },
    ]
    const rendetItem = (item: any) => {
        console.log(JSON.stringify(item), 'itemmm');

        return (
            <View style={styles.subContent}>
                <View style={{ padding: 10 }}>
                    <Text style={styles.numbert}>{item?.number}</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 10 }}>
                    <Text style={[styles.desc, { width: Platform.OS === 'android' ? '85%' : '80%' }]}>{item?.desc}</Text>
                    <View style={{}}>
                        <Image
                            source={item?.img}
                            style={styles.image}
                        />
                    </View>

                </View>
            </View>
        );
    }




    return (
        <View>
            <View style={{ flexDirection: "row", alignItems: "center", width: "90%", alignSelf: "center", marginTop: 30, marginBottom: 10 }}>
                <View>
                    <Text style={styles.overView}>November summary</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                    <Text style={[styles.today, { paddingHorizontal: 4 }]}>Stanza prop.</Text>
                    <Image
                        source={Img.collapse}
                        style={styles.collapseImg}
                    />
                </View>
            </View>
            <FlatList
                contentContainerStyle={{ marginHorizontal: 15 }}
                horizontal
                showsHorizontalScrollIndicator={false}
                data={data}
                renderItem={({ item }) => rendetItem(item)}
                keyExtractor={(item) => item.id?.toString()}
                ItemSeparatorComponent={() => <View style={{
                    paddingHorizontal
                        : 10
                }} />}
                ListFooterComponent={() => <View style={{ marginHorizontal: 20 }} />}
            />
        </View>
    )
}

export default MonthlySummary

const styles = StyleSheet.create({
    subContent: {
        backgroundColor: '#FFCF9D1A',
        borderColor: '#FF945780',
        borderWidth: 1,
        borderRadius: 8,
        width: 144,
        height: 94,
    },
    numbert: {
        fontFamily: FontText.medium,
        fontSize: 20,
        fontWeight: "500",
        color: '#0094FD'
    },
    desc: {
        fontFamily: FontText.regular,
        fontSize: 12,
        fontWeight: "400",
        color: '#000',
        lineHeight: 18
    },
    image: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    },
    overView: {
        fontFamily: FontText.medium,
        fontSize: 14,
        fontWeight: "500",
        lineHeight: 20
    },
    today: {
        fontFamily: FontText.light,
        fontSize: 10,
        fontWeight: "400",
        lineHeight: 20,
        color: Color.black
    },
    collapseImg: {
        width: 16,
        height: 16,
        resizeMode: "contain"
    },
})