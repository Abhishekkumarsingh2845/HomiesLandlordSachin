import { Image, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { Img } from '../../../utils/ImagePath'
import { useNavigation } from '@react-navigation/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Color } from '../../../utils/colors'
import { FontText } from '../../../utils/CustomFont'
import PrimaryTxtInp from '../../../components/PrimaryTxtInp'
import TInput from '../../../components/TInput'
import RadioButtonGroup from '../../../components/RadioButtonComp'
import { Dropdown } from 'react-native-element-dropdown';
import CustomCheckbox from '../../../components/CustomCheckbox'
import PrimaryBtn from '../../../components/PrimaryBtn'

const Createproperty = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    const dropDownData = [
        { label: 'Three Sharing', value: '1' },
        { label: 'Two Sharing', value: '2' },
        { label: 'Five Sharing', value: '3' },

    ];

    const foodMenu = [
        { label: 'Veg1', value: '1' },
        { label: 'Ve2', value: '2' },
        { label: 'Veg3', value: '3' },

    ];

    const [value, setValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);

    const checkboxOptions = [
        { label: 'Wifi', value: 'Wifi' },
        { label: 'Parking', value: 'Parking' },
        { label: 'AC', value: 'AC' },
        { label: 'Non AC', value: 'Non AC' },
    ];

    const handleCheckboxChange = (selectedValues: string[]) => {
        console.log('Selected values:', selectedValues);
    };
    const [deopvisible, setDropIsVisible] = useState(false);

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={'transparent'}
                barStyle={'light-content'}
                translucent={true}
            />
            <LinearGradient colors={['#010101', '#484848']}
                style={styles.linearGradient}>
                <View style={[styles.header, {
                    paddingTop: Platform.OS === 'ios' ? insets.top + 10 : insets.top + 30
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                        onPress={() => navigation.navigate('HomeNavigator', {
                            screen: 'home',
                        })}
                    >
                        <Image
                            source={Img.goback}
                            style={styles.menu}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>Create Property</Text>
                    </View>
                </View>
            </LinearGradient>
            <ScrollView
                bounces={false}
            >
                <View style={styles.body}>
                    <View style={{ marginTop: 10 }}>
                        <Text style={styles.logo}>Logo</Text>
                    </View>

                    <View style={styles.logoContainer}>
                        <View style={{ marginVertical: 15, alignSelf: "center" }}>
                            <Image
                                style={styles.uploadImg}
                                source={Img.upload}
                            />
                            <View style={{ marginVertical: 10 }}>
                                <Text style={styles.uploadTxt}>Upload Logo</Text>
                            </View>

                        </View>
                    </View>
                    <View>
                        <Text style={styles.Owner}>Owner Name</Text>
                        <TInput
                            placeholder='Daniela'
                            marginTop={5}
                            marginBottom={5}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Property Name</Text>
                        <TInput
                            placeholder='Enter Property Name'
                            marginTop={5}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Property Type</Text>
                        <TInput
                            placeholder='Enter Property Type'
                            marginTop={5}
                        />
                    </View>
                    <View>
                        <RadioButtonGroup />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Phone no.</Text>
                        <TInput
                            placeholder='Enter Phone no.'
                            marginTop={5}
                            keyboardType={'phone-pad'}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Address</Text>
                        <TInput
                            placeholder='Enter Address'
                            marginTop={5}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Enter Building</Text>
                        <TInput
                            placeholder='Enter Building'
                            marginTop={5}
                        />
                    </View>
                    <View>
                        <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Text style={styles.Owner}>Select Sharing</Text>
                            <View style={{ marginLeft: "auto", marginRight: 20 }}>
                                <Text style={styles.add}>+ADD</Text>
                            </View>
                        </View>
                    </View>
                    {/* <Dropdown
                        style={[styles.dropdown, isFocus && { borderColor: Color.primary }]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={dropDownData}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={!isFocus ? 'Two Sharing' : '...'}
                        searchPlaceholder="Search..."
                        value={value}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                            setValue(item.value);
                            setIsFocus(false);
                        }}

                    /> */}
                    <View>
                        <TouchableOpacity style={styles.content} onPress={() => setDropIsVisible(!deopvisible)} >
                            <Text style={styles.nonAc}>Two Sharing</Text>
                            <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                                <Image
                                    source={Img.rytArrow}
                                    style={[styles.rytArrow, { transform: [{ rotate: deopvisible ?  '90deg'  : '270deg' }] }]}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>
                    {deopvisible  && (<>
                        <View style={{ paddingHorizontal: 10 }}>
                            <Text style={[styles.nonActxt,{paddingBottom:5}]}>Monthly</Text>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <View>
                                    <Text style={styles.nonAc}>AC</Text>
                                </View>
                                <View style={{ marginLeft: 'auto', marginRight: 25, width: '20%' }}>
                                    <TextInput
                                        style={styles.input}
                                    />
                                </View>

                            </View>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <View>
                                    <Text style={styles.nonAc}>Non-AC</Text>
                                </View>
                                <View style={{ marginLeft: 'auto', marginRight: 25, width: '20%', marginTop: 5 }}>
                                    <TextInput
                                        style={styles.input}
                                    />
                                </View>

                            </View>
                        </View>
                        <View style={{ paddingHorizontal: 10 }}>
                            <Text style={[styles.nonActxt,{paddingBottom:5}]}>Yearly</Text>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <View>
                                    <Text style={styles.nonAc}>AC</Text>
                                </View>
                                <View style={{ marginLeft: 'auto', marginRight: 25, width: '20%' }}>
                                    <TextInput
                                        style={styles.input}
                                    />
                                </View>

                            </View>
                            <View style={{ flexDirection: "row", alignItems: "center" }}>
                                <View>
                                    <Text style={styles.nonAc}>Non-AC</Text>
                                </View>
                                <View style={{ marginLeft: 'auto', marginRight: 25, width: '20%', marginTop: 5 }}>
                                    <TextInput
                                        style={styles.input}
                                    />
                                </View>

                            </View>
                        </View>
                    </>)}
                    <View>
                        <View style={styles.content}>
                            <Text style={styles.nonAc}>Three Sharing</Text>
                            <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                                <Image
                                    source={Img.rytArrow}
                                    style={styles.rytArrow}
                                />
                                <Image
                                    source={Img.dlt}
                                    style={styles.deleteImg}
                                />
                            </View>
                        </View>
                    </View>
                    <View>
                        <View style={styles.content}>
                            <Text style={styles.nonAc}>Five Sharing</Text>
                            <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                                <Image
                                    source={Img.rytArrow}
                                    style={styles.rytArrow}
                                />
                                <Image
                                    source={Img.dlt}
                                    style={styles.deleteImg}
                                />
                            </View>
                        </View>
                    </View>
                    <View>
                        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 5 }}>
                            <Text style={styles.Owner}>Add Amenities</Text>
                            <View style={{ marginLeft: "auto", marginRight: 20 }}>
                                <Text style={[styles.add, { color: '#0094FD' }]}>+ Add More</Text>
                            </View>
                        </View>
                    </View>
                    <CustomCheckbox options={checkboxOptions} onChange={handleCheckboxChange} />
                    <View>
                        <Text style={styles.Owner}>Number of rooms in hostel</Text>
                        <TInput
                            placeholder='No. of rooms'
                            marginTop={5}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Hostel Transportation</Text>
                        <TInput
                            placeholder='Transportation'
                            marginTop={5}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Lock in Period</Text>
                        <TInput
                            placeholder='Lock in Period'
                            marginTop={5}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Add Nearby Places</Text>
                        <TInput
                            placeholder=''
                            marginTop={5}
                            showImage={true}
                            imageSource={Img.search}
                        />
                    </View>
                    <View>
                        <Text style={styles.Owner}>Warden manager details</Text>
                        <TInput
                            placeholder='Name'
                            marginTop={5}
                        />
                        <TInput
                            placeholder='Phone no.'
                            marginTop={10}
                        />
                    </View>
                    <View>
                        <Text style={[styles.Owner, { paddingBottom: 8 }]}>Food menu</Text>
                        <Dropdown
                            style={[styles.dropdown, isFocus && { borderColor: Color.primary }, { paddingHorizontal: 3 }]}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={foodMenu}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder={!isFocus ? 'Veg' : '...'}
                            searchPlaceholder="Search..."
                            value={value}
                            onFocus={() => setIsFocus(true)}
                            onBlur={() => setIsFocus(false)}
                            onChange={item => {
                                setValue(item.value);
                                setIsFocus(false);
                            }}

                        />
                    </View>
                    <View style={styles.nonVeg}>
                        <Text style={styles.selectedTextStyle}>Non Veg</Text>
                    </View>
                    <View>
                        <View style={{ marginTop: 10 }}>
                            <Text style={styles.logo}>Upload Property image </Text>
                        </View>

                        <View style={[styles.logoContainer, { marginTop: 10 }]}>
                            <View style={{ marginVertical: 15, alignSelf: "center" }}>
                                <Image
                                    style={styles.uploadImg}
                                    source={Img.upload}
                                />
                                <View style={{ marginVertical: 10 }}>
                                    <Text style={styles.uploadTxt}>Upload Image</Text>
                                </View>

                            </View>
                        </View>
                    </View>
                    <View>
                        <View style={{ marginTop: 0 }}>
                            <Text style={styles.logo}>Upload Virtual video </Text>
                        </View>

                        <View style={[styles.logoContainer, { marginVertical: 10 }]}>
                            <View style={{ marginVertical: 15, alignSelf: "center" }}>
                                <Image
                                    style={styles.uploadImg}
                                    source={Img.upload}
                                />
                                <View style={{ marginVertical: 10 }}>
                                    <Text style={styles.uploadTxt}>Upload Video</Text>
                                </View>

                            </View>
                        </View>
                    </View>
                    <View>
                        <View style={{ marginTop: 0 }}>
                            <Text style={styles.logo}>Upload Documents </Text>
                        </View>

                        <View style={[styles.logoContainer, { marginVertical: 10 }]}>
                            <View style={{ marginVertical: 15, alignSelf: "center" }}>
                                <Image
                                    style={styles.uploadImg}
                                    source={Img.upload}
                                />
                                <View style={{ marginVertical: 10 }}>
                                    <Text style={styles.uploadTxt}>Upload Documents</Text>
                                </View>

                            </View>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.btn}>
                        <View style={styles.sunContent}>
                            <Text style={styles.doc}>Document.jpg</Text>
                            <View style={styles.delContainer}>
                                <Image
                                    source={Img.eye}
                                    style={styles.eyeImg}
                                />
                                <Image
                                    source={Img.dlt}
                                    style={styles.eyeImg}
                                />
                            </View>
                        </View>

                    </TouchableOpacity>
                </View>
                <PrimaryBtn
                    txt={'Submit'}
                    destination={{ screen: 'PropertyNavigator', params: { screen: 'PropertyDetail' } }}
                    clr={Color.white}
                    bgcolor={Color.primary}
                    mgnBtm={10}
                    mgntop={40}
                />
            </ScrollView>

        </View>
    )
}

export default Createproperty

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    linearGradient: {
        // flex: 1,
        height: 105
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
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
        color: Color.white
    },
    setting: {
        width: 20,
        height: 20,
        resizeMode: "contain"
    },
    logo: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: Color.black
    },
    body: {
        rowGap: 15,
        paddingLeft: '5%',
        paddingTop: 10
    },
    uploadImg: {
        width: 24,
        height: 24,
        resizeMode: "contain",
        alignSelf: "center"
    },
    uploadTxt: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: '#7D7D7D',
        textAlign: "center"
    },
    logoContainer: {
        backgroundColor: Color.white,
        borderColor: '#E6E6E6',
        borderWidth: 2,
        borderStyle: 'dashed',
        width: '95%',
        borderRadius: 12,
    },
    Owner: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: '#000'
    },
    add: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: Color.primary,

    },
    dropdown: {
        width: '95%',
        height: 50,
        borderWidth: 0,
        borderRadius: 8,
        paddingHorizontal: 10,
        backgroundColor: Color.white
    },
    icon: {
        marginRight: 5,
    },
    label: {
        position: 'absolute',
        backgroundColor: 'white',
        left: 22,
        top: 8,
        zIndex: 999,
        paddingHorizontal: 8,
        fontSize: 14,
    },
    placeholderStyle: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.light,
        lineHeight: 18,
        letterSpacing: 0.1
    },
    selectedTextStyle: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.light,
        lineHeight: 18,
        letterSpacing: 0.1,
        color: Color.clr73,
        paddingLeft: 8
    },
    iconStyle: {
        width: 30,
        height: 20,
        marginRight: 18
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
    Monthly: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.medium,
        lineHeight: 24,
        letterSpacing: 0.1,
        color: '#101010'
    },
    nonAc: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.medium,
        lineHeight: 24,
        letterSpacing: 0.1,
        color: Color.clr73
    },
    input: {
        height: 30,
        borderColor: Color.clr87,
        borderWidth: 1,
        borderRadius: 5
    },
    rytArrow: {
        width: 10,
        height: 15,
        resizeMode: "contain",
        marginRight: 5
    },
    deleteImg: {
        width: 16,
        height: 16,
        resizeMode: "contain",
        marginLeft: 5
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Color.white,
        width: '95%',
        borderRadius: 6,
        height: 50,
        paddingHorizontal: 15
    },
    nonVeg: {
        backgroundColor: '#ECECEC',
        width: '95%',
        height: 50,
        borderRadius: 6,
        justifyContent: "center",
        fontFamily: FontText.light
    },
    doc: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: Color.white
    },
    btn: {
        backgroundColor: '#757575',
        borderRadius: 12,
        paddingVertical: 15,
        width: '95%',
        paddingHorizontal: 15
    },
    eyeImg: {
        width: 20,
        height: 20,
        resizeMode: "contain",
        tintColor: Color.white,
        marginLeft: 10
    },
    sunContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    delContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: "auto"
    },
    nonActxt: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.medium,
        lineHeight: 24,
        color: '#101010',
        letterSpacing: 0.1
    }
})