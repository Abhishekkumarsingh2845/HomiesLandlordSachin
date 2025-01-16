import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';
// Importing a sample icon from react-native-vector-icons

const RadioButtonGroup: React.FC = () => {
    const [selectedOption, setSelectedOption] = useState<string>('boys');

    // Function to handle selection change
    const handleSelect = (option: string) => {
        setSelectedOption(option);
    };

    return (
        <View style={styles.container}>
            {/* Boys Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedOption === 'boys' && { backgroundColor: Color.primary },
                ]}
                onPress={() => handleSelect('boys')}>
                <Image
                    source={Img.girl}
                    style={[styles.boy, { tintColor: selectedOption === 'boys' ? 'white' : 'gray' }]}
                />
                <Text style={[styles.text, selectedOption === 'boys' && { color: 'white' }]}>Boys</Text>

                {selectedOption === 'boys' ?
                    <Image
                        source={Img.selectedradio}
                        style={[styles.boy, { tintColor: selectedOption === 'boys' ? 'white' : 'gray' }]}
                    /> :
                    <Image
                        source={Img.radioBtn}
                        style={[styles.boy, { tintColor: selectedOption === 'boys' ? 'white' : 'gray' }]}
                    />
                }

            </TouchableOpacity>

            {/* Girls Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedOption === 'girls' && { backgroundColor: Color.primary },
                ]}
                onPress={() => handleSelect('girls')}>
                <Image
                    source={Img.boy}
                    style={[styles.boy, { tintColor: selectedOption === 'girls' ? 'white' : 'gray' }]}
                />
                <Text style={[styles.text, selectedOption === 'girls' && { color: 'white' }]}>Girls</Text>
                {selectedOption === 'girls' ?
                    <Image
                        source={Img.selectedradio}
                        style={[styles.boy, { tintColor: selectedOption === 'girls' ? 'white' : 'gray' }]}
                    /> :
                    <Image
                        source={Img.radioBtn}
                        style={[styles.boy, { tintColor: selectedOption === 'girls' ? 'white' : 'gray' }]}
                    />
                }
            </TouchableOpacity>

            {/* Co-Ed Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedOption === 'coed' && { backgroundColor: Color.primary },
                ]}
                onPress={() => handleSelect('coed')}>
                <Text style={[styles.text, selectedOption === 'coed' && { color: 'white' }]}>Co-Ed</Text>
                {selectedOption === 'coed' ?
                    <Image
                        source={Img.selectedradio}
                        style={[styles.boy, { tintColor: selectedOption === 'coed' ? 'white' : 'gray' }]}
                    /> :
                    <Image
                        source={Img.radioBtn}
                        style={[styles.boy, { tintColor: selectedOption === 'coed' ? 'white' : 'gray' }]}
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
