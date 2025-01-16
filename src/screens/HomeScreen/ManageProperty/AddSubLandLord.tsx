import { Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Img } from '../../../utils/ImagePath'
import { FontText } from '../../../utils/CustomFont'
import { Color } from '../../../utils/colors'
import { useNavigation } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import TInput from '../../../components/TInput'
import PrimaryBtn from '../../../components/PrimaryBtn'


const AddSubLandLord = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1 }}>
            <LinearGradient colors={['#010101', '#484848']}
                style={styles.linearGradient}>
                <View style={[styles.header, {
                    paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top
                        + 40
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                        onPress={() => navigation.goBack()}
                    >
                        <Image
                            source={Img.goback}
                            style={styles.menu}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>Add Sub Landlord</Text>
                    </View>
                </View>

            </LinearGradient>
            <View style={{ paddingLeft: '5%', paddingTop: '5%', rowGap: 15 }}>
                <View>
                    <Text style={styles.Owner}>Name</Text>
                    <TInput
                        placeholder='Name'
                        marginTop={5}

                    />
                </View>
                <View>
                    <Text style={styles.Owner}>Email ID</Text>
                    <TInput
                        placeholder='Email ID'
                        marginTop={5}

                    />
                </View>
                <View>
                    <Text style={styles.Owner}>Phone Number</Text>
                    <TInput
                        placeholder='Phone Number'
                        marginTop={5}
                        keyboardType='phone-pad'
                        returnKeyType='done'
                    />
                </View>
            </View>
            <PrimaryBtn
                txt={'Save'}
                destination={{ screen: 'PropertyNavigator', params: { screen: 'PropertyDetail' } }}
                clr={Color.white}
                bgcolor={Color.primary}
                mgnBtm={30}
                mgntop={'auto'}
            />
        </View>

    )
}

export default AddSubLandLord

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        height: Platform.OS === 'android' ? 100 : 110
    },
    menu: {
        width: 24,
        height: 24,
        resizeMode: "contain",
        tintColor: Color.white
    },
    leadTxt: {
        fontSize: 16,
        fontWeight: '700',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: '#F1F1F1'
    },
    setting: {
        width: 20,
        height: 20,
        resizeMode: "contain"
    },
    Owner: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: '#000'
    },
})