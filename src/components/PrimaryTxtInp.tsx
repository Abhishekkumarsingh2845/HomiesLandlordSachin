import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';
import { FontText } from '../utils/CustomFont';
import { MultiSelect } from 'react-native-element-dropdown';


const PrimaryTxtInp = ({ plchldtxt, mrgtop, plsTxtClr,value,onChangeText,keyboardtype,maxlength,multiline}:any) => {
    return (
        <View style={[styles.container, { marginTop: mrgtop }]}>
            <TextInput
                style={styles.txtipt}
                placeholder={plchldtxt}
                placeholderTextColor={plsTxtClr}
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardtype}
                maxLength={maxlength}
                multiline={multiline}
            />
        </View>
    );
};

export default PrimaryTxtInp;

const styles = StyleSheet.create({
    container: {
        borderWidth: 2,
        paddingVertical: Platform.OS === "ios" ? 14 : 2,
        borderColor: '#E6E6E6',
        borderRadius: 6,
        paddingHorizontal: 5,

    },
    txtipt: {
        width: '100%',
        fontFamily: FontText.light,
        fontWeight: '400',
        fontSize: 14,
        letterSpacing: 0.1
    },
});