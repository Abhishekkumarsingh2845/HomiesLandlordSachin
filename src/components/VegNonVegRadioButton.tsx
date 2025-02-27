import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Color } from '../utils/colors';  // Your Color utils file
import { Img } from '../utils/ImagePath';  // Your Img utils file

interface RadioButtonGroupProps {
    selectedFoodOption: string[];  // Array of selected food options (Veg, Non-Veg)
    onSelect: (option: string[]) => void;
}

const VegNonVegRadioButton: React.FC<RadioButtonGroupProps> = ({ selectedFoodOption, onSelect }) => {
    // console.log("selectedFoodOption", selectedFoodOption);

    const handleSelect = (option: string) => {

        let updatedOptions: string[];

        if (selectedFoodOption?.includes(option)) {
            updatedOptions = selectedFoodOption.filter(item => item !== option);
        } else {
            updatedOptions = [...selectedFoodOption, option];
        }
        onSelect(updatedOptions);
    };


    return (
        <View style={styles.checkboxContainer}>
            {/* Veg Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedFoodOption?.includes('Veg') && { backgroundColor: Color.primary },  // Apply primary background if selected
                ]}
                onPress={() => handleSelect('Veg')}>
                <View style={[styles.radioButton, {
                    borderColor: selectedFoodOption.includes('Veg') ? 'white' : 'gray'  // Change border color based on selection
                }]}>
                    {selectedFoodOption?.includes('Veg') && (
                        <Image
                            source={Img.selectedradio}
                            style={[styles.boy, { tintColor: 'white' }]}  // Tint white when selected
                        />
                    )}
                </View>
                <Text style={[styles.text, selectedFoodOption?.includes('Veg') && { color: 'white' }]}>Veg</Text>
            </TouchableOpacity>

            {/* Non-Veg Button */}
            <TouchableOpacity
                style={[
                    styles.button,
                    selectedFoodOption?.includes('Non-Veg') && { backgroundColor: Color.primary },  // Apply primary background if selected
                ]}
                onPress={() => handleSelect('Non-Veg')}>
                <View style={[styles.radioButton, {
                    borderColor: selectedFoodOption?.includes('Non-Veg') ? 'white' : 'gray'  // Change border color based on selection
                }]}>
                    {selectedFoodOption?.includes('Non-Veg') ? (
                        <Image
                            source={Img.selectedradio}
                            style={[styles.boy, { tintColor: 'white' }]}  // Tint white when selected
                        />
                    ) : (
                        <Image
                            source={Img.radioBtn}
                            style={[styles.boy, { tintColor: 'gray' }]}  // Default gray when unselected
                        />
                    )}
                </View>
                <Text style={[styles.text, selectedFoodOption?.includes('Non-Veg') && { color: 'white' }]}>Non-Veg</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    checkboxContainer: {
        width: '90%',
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
        width: '100%',
        marginHorizontal: 5,
    },
    text: {
        fontSize: 16,
        marginLeft: 8,
        flex: 1,
        color: 'black',
    },
    radioButton: {
        width: 20,
        height: 20,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: 'gray',
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    boy: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
});

export default VegNonVegRadioButton;
