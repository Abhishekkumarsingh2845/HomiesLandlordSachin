import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';
// Importing a sample icon from react-native-vector-icons

interface RadioButtonGroupProps {
    selectedOption: string;
    onSelect: (option: string) => void;
}

const RadioButtonGroup: React.FC<RadioButtonGroupProps> = ({ selectedOption, onSelect }) => {

    const handleSelect = (option: string) => {
        onSelect(option);
    };

    return (
        <View style={styles.container}>
            {/* Boys Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedOption === 'Boys' && { backgroundColor: Color.primary },
                ]}
                onPress={() => handleSelect('Boys')}>
                <Image
                    source={Img.boy}
                    style={[styles.boy, { tintColor: selectedOption === 'Boys' ? 'white' : 'gray' }]}
                />
                <Text style={[styles.text, selectedOption === 'Boys' && { color: 'white' }]}>Boys</Text>

                {selectedOption === 'Boys' ?
                    <Image
                        source={Img.selectedradio}
                        style={[styles.boy, { tintColor: selectedOption === 'Boys' ? 'white' : 'gray' }]}
                    /> :
                    <Image
                        source={Img.radioBtn}
                        style={[styles.boy, { tintColor: selectedOption === 'Boys' ? 'white' : 'gray' }]}
                    />
                }

            </TouchableOpacity>

            {/* Girls Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedOption === 'Girls' && { backgroundColor: Color.primary },
                ]}
                onPress={() => handleSelect('Girls')}>
                <Image
                    source={Img.girl}
                    style={[styles.boy, { tintColor: selectedOption === 'Girls' ? 'white' : 'gray' }]}
                />
                <Text style={[styles.text, selectedOption === 'Girls' && { color: 'white' }]}>Girls</Text>
                {selectedOption === 'Girls' ?
                    <Image
                        source={Img.selectedradio}
                        style={[styles.boy, { tintColor: selectedOption === 'Girls' ? 'white' : 'gray' }]}
                    /> :
                    <Image
                        source={Img.radioBtn}
                        style={[styles.boy, { tintColor: selectedOption === 'Girls' ? 'white' : 'gray' }]}
                    />
                }
            </TouchableOpacity>

            {/* Co-Ed Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedOption === 'Co-living' && { backgroundColor: Color.primary },
                ]}
                onPress={() => handleSelect('Co-living')}>
                <Text style={[styles.text, selectedOption === 'coed' && { color: 'white' }]}>Co-Living</Text>
                {selectedOption === 'Co-living' ?
                    <Image
                        source={Img.selectedradio}
                        style={[styles.boy, { tintColor: selectedOption === 'Co-living' ? 'white' : 'gray' }]}
                    /> :
                    <Image
                        source={Img.radioBtn}
                        style={[styles.boy, { tintColor: selectedOption === 'Co-living' ? 'white' : 'gray' }]}
                    />
                }
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        marginTop: 0,
        alignItems: "center",
        flexWrap: "wrap"
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 16,
        marginVertical: 8,
        borderRadius: 6,
        backgroundColor: Color.white,
        borderWidth: 0,
        borderColor: 'gray',
        width: '45%',
        marginHorizontal: 5
    },
    text: {
        fontSize: 16,
        marginLeft: 8,
        flex: 1,
        color: 'black',
    },
    radioButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: 'gray',
        backgroundColor: 'transparent',
    },
    boy: {
        width: 20,
        height: 20,
        resizeMode: "contain"
    }
});

export default RadioButtonGroup;
