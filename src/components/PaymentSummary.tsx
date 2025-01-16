import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { FontText } from '../utils/CustomFont'

const PaymentSummary = () => {
    const data = [
        {
            id: 1,
            name: 'St',
            title: 'November’s rent payments',
            amt: '₹55,000',
            istrue: false

        },
        {
            id: 2,
            name: 'Ar',
            title: 'November’s rent Dues',
            amt: '₹43,000',
            istrue: true
        }
    ]

    const renderItem = (item: any) => {
        return (
            <View style={styles.itemContainer}>
                <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 10 }}>
                    <View style={[styles.item, { backgroundColor: item.istrue ? '#FFC5BE' : '#FFC800' }]}>
                        <Text style={styles.name}>{item?.name}</Text>
                    </View>
                    <View style={{ justifyContent: "center", paddingLeft: 15 }}>
                        <Text style={styles.title}>{item?.title}</Text>
                        <Text style={[styles.amt, { color: item?.istrue ? '#FF4040' : '#55B56A' }]}>{item?.amt}</Text>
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
        />
    )
}

export default PaymentSummary

const styles = StyleSheet.create({
    itemContainer: {
        width: '90%',
        alignSelf: "center",
        borderWidth: 1,
        borderColor: 'rgba(255, 184, 58, 0.5)',
        borderRadius: 8,
        backgroundColor: 'rgba(255, 184, 58, 0.1)',
        paddingVertical: 15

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
    }

})