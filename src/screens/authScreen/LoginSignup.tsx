import { Image, StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import React from 'react';
import PrimaryBtn from '../../components/PrimaryBtn';

import { useNavigation } from '@react-navigation/native';
import { Color } from '../../utils/colors';
import {
    CodeField,
    useBlurOnFulfill,
    useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { Img } from '../../utils/ImagePath';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import { TopSpace } from '../../utils/utli';
import { FontText } from '../../utils/CustomFont';

const LoginSignup = () => {
    const navigation = useNavigation(); // Initialize navigation
    const [value, setValue] = React.useState<number>(0);
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });
    const CELL_COUNT = 4;

    const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
    return (
        <View style={styles.container}>
            <SafeAreaView />
            <View style={{ paddingHorizontal: 20 }}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image source={Img.goback} style={styles.arrow} />
                </TouchableOpacity>
                <Text style={styles.verify}>Verify your mobile number</Text>
                <View style={{width:'98%'}}>
                    <Text style={styles.sendotp}>We have sent you an OTP on your mobile
                        number +1 8745XXXX2 </Text>
                </View>
                {/* <Text style={styles.sendotp}>We have sent you an OTP on your mobile</Text>
                <Text style={styles.sendno}>number +1 8745XXXX2 </Text> */}
                <Text style={styles.enterotp}>Enter OTP here</Text>
                {/* <Otp /> */}
                <View style={{ width: "100%", alignSelf: "center" }}
                // style={{ width: Platform.OS === 'android' ? '85%' : '90%', paddingLeft: 15, paddingTop: 10 }}
                >
                    <CodeField
                        ref={ref}
                        {...props}
                        // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
                        value={value}
                        onChangeText={(num) => setValue(num)}
                        cellCount={CELL_COUNT}
                        rootStyle={styles.codeFieldRoot}
                        keyboardType="number-pad"
                        textContentType="oneTimeCode"
                        autoComplete={Platform.select({ android: 'sms-otp', default: 'one-time-code' })}
                        testID="my-code-input"
                        renderCell={({ index, symbol, isFocused }) => (
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <Text
                                    key={index}
                                    style={[styles.cell, isFocused && styles.focusCell]}
                                    onLayout={getCellOnLayoutHandler(index)}>
                                    {symbol || (isFocused ? <Cursor /> : null)}
                                </Text>
                            </View>
                        )}

                    />
                </View>

                <View style={styles.timer}>
                    <Text style={styles.timerTxt}>00 : 29</Text>
                    <Text style={styles.resend}>Resend Code</Text>
                </View>
            </View>

            <View style={{ marginTop: "auto", marginBottom: 30, width: "100%" }}>
                <PrimaryBtn
                    txt={'Verify OTP'}
                    bgcolor={Color.primary}
                    clr={Color.white}
                    destination={'Otpverify'}
                    mgntop={20}
                />
            </View>

        </View>
    );
};

const Cursor = () => {
    return (
        <Text style={{
            color: Colors.yellow
        }}>|</Text>
    )
}

export default LoginSignup;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // paddingHorizontal: 20,
        backgroundColor: Color.white,
        paddingTop: Platform.OS === 'android' ? TopSpace + 20 : null
    },
    timer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        width: '95%',
        alignSelf: "center"
    },
    arrow: {
        width: 25,
        height: 25,
        resizeMode: 'contain',
        marginTop: 10,
    },
    verify: {
        fontSize: 18,
        fontWeight: '700',
        lineHeight: 22,
        color: Color.black,
        marginTop: 20,
        fontFamily: FontText.bold
    },
    sendotp: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 18,
        color: '#7D7D7D',
        marginTop: 10,
        letterSpacing: 1,
        fontFamily: FontText.medium
    },
    sendno: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 18,
        color: '#7D7D7D',
        fontFamily: FontText.medium
    },
    enterotp: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 18,
        color: Color.black,
        marginTop: 40,
        fontFamily: FontText.medium
    },
    root: { flex: 1 },
    title: { textAlign: 'center', fontSize: 30 },
    codeFieldRoot: { marginTop: 20 },
    cell: {
        width: 73,
        height: 48,
        // lineHeight: 55,
        fontSize: 24,
        borderWidth: 0,
        borderColor: Colors.borderColour,
        textAlign: 'center',
        justifyContent: "center",
        borderRadius: 12,
        textAlignVertical: 'center',
        backgroundColor: '#F0F0F0'
    },
    focusCell: {
        borderColor: '#000',
        justifyContent: 'center',
        borderWidth: 0.5
    },
    timerTxt: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 18,
        color: '#7D7D7D',
        fontFamily: FontText.medium,

    },
    resend: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 20,
        color: '#000',
        fontFamily: FontText.medium,
        //  paddingRight:"4%"
    }
});