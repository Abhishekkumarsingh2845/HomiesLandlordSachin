import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';


// Define prop types
interface NearbyProps {
    name: string;
    bgcolor: string;
    imgSource: any;
    textColor?: string;
}

const Nearby: React.FC<NearbyProps> = ({ name, bgcolor, imgSource, textColor = '#DB22FF' }) => {
    return (
        <TouchableOpacity style={[styles.container, { backgroundColor: bgcolor }]}>
            <View style={styles.circlecontianer}>
                <Image source={imgSource} style={styles.circle} />
            </View>
            <Text style={[styles.name, { color: textColor }]}>{name}</Text>
        </TouchableOpacity>
    );
};

export default Nearby;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 15,
        justifyContent: 'flex-start',
        marginLeft: 10,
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
        justifyContent: 'center',
    },
    circle: {
        width: 10,
        height: 10,
        resizeMode: "contain"
    }
});
