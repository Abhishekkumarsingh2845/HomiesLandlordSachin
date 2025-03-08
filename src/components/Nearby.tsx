import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';
import Location from 'react-native-vector-icons/Entypo';
import { FontText } from '../utils/CustomFont';

// Define prop types
interface NearbyProps {
    name: string;
    bgcolor: string;
    imgSource: any;
    textColor?: string;
    nearbyplaces: string[]
}

const Nearby: React.FC<NearbyProps> = ({ nearbyplaces, bgcolor, imgSource, textColor = '#DB22FF' }) => {
    if (nearbyplaces.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Location name="location-pin" size={18} color={'#000000'} />
                <Text style={styles.nearbytxt}>Nearby</Text>
            </View>
            <View style={styles.nearbyRow}>
                {nearbyplaces.map((place) => {
                    const placeNameBeforeComma = place?.place_name?.split(',')[0];

                    return (
                        <TouchableOpacity
                            key={place._id}
                            style={{ backgroundColor: bgcolor, marginHorizontal: 5, marginVertical: 5 }}
                        >
                            {/* <View style={styles.circlecontianer}>
                            <Image source={imgSource} style={styles.circle} />
                        </View> */}
                            <View style={styles.nameView}>
                                <Text style={[styles.name, { color: textColor }]}>{placeNameBeforeComma}</Text>
                            </View>

                        </TouchableOpacity>
                    );
                })}
            </View>

        </View>
    );
};

export default Nearby;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 5,
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 15,
        justifyContent: 'flex-start'
    },
    name: {
        fontSize: 12,
        marginLeft: 5,
        fontWeight: '500',
        color: '#DB22FF',
    },
    circlecontianer: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Color.white,
        alignItems: 'center',
        justifyContent: 'center'
    },
    circle: {
        width: 10,
        height: 10,
        resizeMode: "contain"
    },
    nameView: {
        borderWidth: 0,
        paddingHorizontal: 8,
        borderRadius: 20,
        paddingVertical: 5,
        backgroundColor: "#FFE3B1"
    },
    nearbytxt: {
        fontSize: 12,
        fontFamily: FontText.medium,
        color: '#000000',
        lineHeight: 16,

    },
    nearbyRow: {
        flexDirection: "row", alignItems: "center",
        width: '95%', flexWrap: "wrap",
    }
});
