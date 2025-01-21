import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
    Platform,
} from 'react-native';
import React, { useEffect, useRef, useState, } from 'react';

import { useNavigation ,useRoute} from '@react-navigation/native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Wifi from 'react-native-vector-icons/FontAwesome5';
import Pool from 'react-native-vector-icons/MaterialIcons';
import PropertyInfoCard from '../../../components/PropertyInfoCard';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Video from '../../../components/Video';
import Amenity from '../../../components/Amenity';
import { Color } from '../../../utils/colors';
import { Img } from '../../../utils/ImagePath';
import Sharing from '../../../components/Sharing';
import NearLocationProperty from '../../../components/NearLocationProperty';
import PermonthRent from '../../../components/PermonthRent';
import { FontText } from '../../../utils/CustomFont';
import PrimaryBtn from '../../../components/PrimaryBtn';
import { deviceHeight } from '../../../utils/utli';
import RentedCard from '../../../components/RentedCard';
import SubCard from '../../../components/SubCard';

interface PropertyDetailProps { }


const PropertyDetail: React.FC<PropertyDetailProps> = () => {
    const navigation = useNavigation();
    const route = useRoute(); // Access route to retrieve params
    const [isSubCardVisible, setSubCardVisible] = useState<boolean>(false); // Default to false
    const bottomSheetRef = useRef<any>(null); // Reference for bottom sheet component

    const toggleSubCardVisibility = () => {
        setSubCardVisible(!isSubCardVisible);
    };

    useEffect(() => {
        if (route.params?.name) {
            setSubCardVisible(true);
        }
    }, [route.params]);

    const handleRequestSent = () => {
        console.log('Button Pressed!');
        bottomSheetRef.current?.open(); 
    };
    const insets = useSafeAreaInsets();
    return (
        <View style={styles.container}>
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
                        <Text style={styles.leadTxt}>Property Details</Text>
                    </View>
                    <View style={{ marginLeft: "auto", flexDirection: "row", alignItems: "center" }}>
                        <Image
                            source={Img.share}
                            style={[styles.setting, { marginRight: 10 }]}
                        />
                        <Image
                            source={Img.heart}
                            style={[styles.setting, { marginHorizontal: 10 }]}
                        />
                    </View>
                </View>
            </LinearGradient>
            <ScrollView>
                <View style={styles.subcontainer}>
                    <PropertyInfoCard />
                    <Text style={styles.amenttxt}>Amenities</Text>
                    <View style={styles.amenitycontainer}>
                        <Amenity
                            iconName="Wifi"
                            txt={'Wifi'}
                            iconType={FontAwesome5}
                            icon={<Wifi name="wifi" size={16} color={'black'} />}
                        />
                        <Amenity
                            txt={'Parking'}
                            mrgnleft={5}
                            icon={
                                <Image
                                    source={Img.parkingicon}
                                    style={{ width: 25, height: 20, resizeMode: 'contain' }}
                                />
                            }
                        />
                        <Amenity
                            txt={'Gym'}
                            mrgnleft={5}
                            icon={
                                <Image
                                    source={Img.gymicon}
                                    style={{ width: 25, height: 20, resizeMode: 'contain' }}
                                />
                            }
                        />
                        <Amenity
                            txt={'Pool'}
                            mrgnleft={5}
                            icon={<Pool name="pool" size={19} color={'black'} />}
                        />
                    </View>
                    <View style={{ paddingTop: 15 }}>
                        <Text style={styles.desc}>Description</Text>
                        <View style={styles.line}></View>
                        <Text style={styles.dmgTxt}>If any item gets damaged, a charge of  extra ₹5000</Text>
                    </View>
                    <Sharing />
                    <Video />
                    <Text style={styles.neaerbytxt}>Near by Property </Text>
                    <NearLocationProperty />

                    {isSubCardVisible &&<View style={{ flexDirection: "row", alignItems: "center", width: "90%", alignSelf: "center", marginTop: 30, }}>
                                        <View>
                                            <Text style={styles.overView}>Sub Landlord Details</Text>
                                        </View>
                                        <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                                        
                                            <Image
                                                source={Img.deleteImg}
                                                style={styles.collapseImg}
                                            />
                                        </View>
                                    </View>}
                {isSubCardVisible && <SubCard />} 


                </View>
                <View>
                    <PrimaryBtn
                        txt={'Add Sub Landlord'}
                        clr={Color.white}
                        bgcolor={Color.primary}
                        brdcolor={Color.primary}
                        brdwdth={1.5}
                        mgntop={40}
                        mgnBtm={20}
                        destination={{ screen: 'PropertyNavigator', params: { screen: 'AddSubLandLord'} }}

                    />
                </View>
            
            </ScrollView>
        </View>
    );
};

export default PropertyDetail;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F1F1',
    },
    subcontainer: {
        paddingHorizontal: 20,
    },
    amenitycontainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
    },
    amenttxt: {
        fontSize: 14,
        fontFamily: FontText.medium,
        color: Color.black,
        marginVertical: 10,
    },
    neaerbytxt: {
        fontSize: 14,
        fontFamily: FontText.medium,
        color: Color.black,
        marginLeft: 5,
        marginVertical: 10,
    },
    closeButton: {
        position: 'absolute',
        bottom: 100,
        alignSelf: 'center',
        backgroundColor: Color.primary,
        paddingHorizontal: 40,
        paddingVertical: 10,
        borderRadius: 10,
    },
    closeButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 16,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        height: Platform.OS === 'android' ? 105 : 110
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
    desc: {
        fontSize: 12,
        fontWeight: '700',
        fontFamily: FontText.bold,
        lineHeight: 18,
        color: '#101010',
    },
    line: {
        borderWidth: 1,
        borderColor: '#BEC1C4',
        marginHorizontal: 0,
        marginTop: 10,
    },
    dmgTxt: {
        paddingVertical: 10,
        fontSize: 10,
        fontWeight: '400',
        fontFamily: FontText.regular,
        lineHeight: 16,
        color: '#101010',
    }

    ,
    overView: {
        fontFamily: FontText.medium,
        fontSize: 14,
        fontWeight: "500",
        lineHeight: 20
    },
    today: {
        fontFamily: FontText.light,
        fontSize: 10,
        fontWeight: "400",
        lineHeight: 20,
        color: Color.black
    },
    collapseImg: {
        width: 16,
        height: 16,
        resizeMode: "contain",
        tintColor:'000000'
    },
});
