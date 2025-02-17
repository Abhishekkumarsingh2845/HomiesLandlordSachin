import { FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Img } from '../utils/ImagePath'
import { useNavigation } from '@react-navigation/native'
import { FontText } from '../utils/CustomFont'
import { Color } from '../utils/colors'
import { MenuProvider } from 'react-native-popup-menu';
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../redux/store'
import { dellandlordProperty, landlordProperty } from '../redux/CreateProperty.slice'
import Toast from 'react-native-toast-message'


interface CustomCheckboxProps {
    isChecked: boolean;
    onToggle: () => void;
    label: string;
}

interface Sharing {
    sharingType: string;
    rentPerPerson: RentPerPerson;
    deposit: string;
    _id: string;
}

// Define the type for the input array, which is an array of Sharing objects
type SharingArray = Sharing[];

const CustomCheckbox = ({ isChecked, onToggle, label }: CustomCheckboxProps) => {
    return (
        <TouchableOpacity style={styles.checkboxContainerr} onPress={onToggle}>
            <View style={[styles.checkbox, isChecked && styles.checked]}>
                {isChecked && <Image source={Img.check} style={{ width: 12, height: 12 }} />}
            </View>
            <Text style={styles.checkboxText}>{label}</Text>
        </TouchableOpacity>
    );
};
const FindProperty = ({ item }) => {
    // console.log('itemmmmm,mcd', JSON.stringify(item));

    const dispatch = useDispatch<AppDispatch>();

    const propData = useSelector(
        (state: RootState) => state.CreateProperty.propertyData
    );

    const navigation = useNavigation();

    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            hdPropertyData();
        });

        return unsubscribe;
    }, [navigation]);

    const hdPropertyData = async () => {
        const response = await dispatch(landlordProperty()).unwrap();

    }
    const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
    const [showOptions, setShowOptions] = useState(false);
    const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string | null }>({});
    const [modalVisible, setModalVisible] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
    const [itemToDelete, setItemToDelete] = useState<string | null>(null);

    const handleMenuOption = (itemId: string, option: string) => {
        setSelectedOptions(prev => ({ ...prev, [itemId]: option }));
        setShowOptions(false);

        if (option === 'Delete') {
            setItemToDelete(itemId);
            setIsModalVisible(!modalVisible);

        } else if (option === 'Edit') {
            navigation.navigate('PropertyNavigator', { screen: 'EditProperty' });
        } else if (option === 'Property Full') {
            navigation.navigate('PropertyNavigator', { screen: 'PropertyDetail' });
        }
    };

    const handleDelete = async (id) => {
        console.log('idididid', id);
        const res = await dispatch(dellandlordProperty({
            propertyId: id
        })).unwrap();
        console.log('response inside handleDelete', JSON.stringify(res));
        if (res?.status === 200) {
            Toast.show({
                type: 'success',
                text1: res?.message
            })
            setIsModalVisible(false);
            hdPropertyData();
        }
        else if (res?.status === 404) {
            Toast.show({
                type: 'error',
                text1: res?.message
            })
            return
        }
    };

    const findMinRent = (sharingArr) => {
        return sharingArr?.reduce((minRent, share) => {
            const monthlyAC = parseFloat(share?.monthlyRent?.AC);
            const monthlyNonAC = parseFloat(share?.monthlyRent?.nonAC);
            const yearlyAC = parseFloat(share?.yearlyRent?.AC);
            const yearlyNonAC = parseFloat(share?.yearlyRent?.nonAC);

            const currentMin = Math.min(monthlyAC, monthlyNonAC, yearlyAC, yearlyNonAC);

            return currentMin < minRent ? currentMin : minRent;
        }, 0);
    };

    const minRent = findMinRent(item?.sharing);

    return (

        <>
            <TouchableOpacity style={styles.itemContainer}
                onPress={() =>
                    navigation.navigate('PropertyNavigator', {
                        screen: 'PropertyDetail',
                        params: {
                            propertyDetail: item, 
                        },
                    })
                }

            >
                <View style={{ flexDirection: 'row', alignItems: "center" }}>
                    <View style={styles.imgContainer}>
                        <Image
                            source={item?.img ? item?.img : require('../assets/images/hostel.png')}
                            style={styles.img}
                        />
                    </View>
                    <View>
                        <View style={{ flexDirection: "row", alignItems: "center", width: '80%' }}>
                            <Text style={styles.name}>{item?.property_name}</Text>
                            <View style={{ marginLeft: "auto", marginRight: 8, position: "relative" }}>
                                <TouchableOpacity
                                    onPress={() => {
                                        setSelectedItemId(item._id);
                                        setShowOptions(!showOptions);
                                    }}
                                >
                                    <Image source={Img.dot} style={styles.image} />
                                </TouchableOpacity>
                                {(selectedItemId === item?._id && showOptions) &&
                                    <View style={styles.optionsMenu}>
                                        <View style={styles.checkboxContainer}>
                                            <CustomCheckbox
                                                isChecked={selectedOptions[item._id] === 'Delete'}
                                                onToggle={() => handleMenuOption(item._id, 'Delete')}
                                                label="Delete"
                                            />
                                            <CustomCheckbox
                                                isChecked={selectedOptions[item._id] === 'Edit'}
                                                onToggle={() => handleMenuOption(item._id, 'Edit')}
                                                label="Edit"
                                            />
                                            <CustomCheckbox
                                                isChecked={selectedOptions[item._id] === 'Property Full'}
                                                onToggle={() => handleMenuOption(item._id, 'Property Full')}
                                                label="Property Full"
                                            />
                                        </View>
                                    </View>}
                            </View>
                        </View>

                        <View style={{ paddingVertical: 5 }}>
                            <Text style={styles.phone}>{item?.address}</Text>
                        </View>
                        <View style={{ paddingBottom: 5 }}>
                            <Text style={styles.phone}>Rent - {minRent}/-</Text>
                        </View>
                        <View style={{}}>
                            <Text style={styles.sl}>{item?.owner_name}</Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>

            <Modal
                animationType="slide"
                transparent={true}
                visible={isModalVisible}
                onRequestClose={() => {
                    setIsModalVisible(!isModalVisible);
                }}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>Are you sure you want to
                            delete this property</Text>
                        <View style={styles.btnContainer}>
                            <TouchableOpacity style={styles.yesContainer} onPress={() => handleDelete(itemToDelete)}>
                                <Text style={styles.yes}>Yes</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.noContainer} onPress={() => setIsModalVisible(!isModalVisible)}>
                                <Text style={[styles.yes, { color: Color.primary }]}>No</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    )
}

export default FindProperty

const styles = StyleSheet.create({
    itemContainer: {
        width: '100%',
        alignSelf: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#F0EBEB',
        borderRadius: 12,
        backgroundColor: Color.white,
        paddingVertical: 15,
        boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)',
    },

    name: {
        fontSize: 12,
        fontWeight: '500',
        fontFamily: FontText.medium,
        lineHeight: 18,
        color: '#101010'
    },
    image: {
        width: 16,
        height: 15,
        resizeMode: "contain",
        tintColor: '#101010',

    },
    row: {
        flexDirection: "row",
        justifyContent: 'space-between',
        width: '100%',
        marginVertical: 2
    },
    rowItem: {
        flexDirection: "row",
        alignItems: "center",
        width: '50%'
    },
    callImg: {
        width: 16,
        height: 16,
        resizeMode: "contain"
    },
    emailImg: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    },
    phone: {
        fontSize: 10,
        fontWeight: '500',
        fontFamily: FontText.light,
        lineHeight: 15,
        color: '#878787'
    },
    location: {
        width: 15,
        height: 15,
        resizeMode: "contain",
        tintColor: Color.black
    },

    imgContainer: {
        marginHorizontal: 15

    },
    img: {
        width: 90,
        height: 76,
        resizeMode: 'contain',
        borderRadius: 12
    },
    sl: {
        fontSize: 10,
        fontWeight: '500',
        fontFamily: FontText.light,
        lineHeight: 15,
        color: '#0094FD'
    },
    menuOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    menuText: {
        fontSize: 16,
        marginLeft: 10,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',

    },
    optionsMenu: {
        zIndex: 1,
        position: 'absolute',
        left: -100,
        top: 15,
        backgroundColor: Color.white,
        borderRadius: 10,
        paddingHorizontal: 20,
        // padding: 20,
        width: 130,
        elevation: 2
    },
    optionTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
    },
    checkboxContainer: {
        marginVertical: 10,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 5,
    },
    optionText: {
        fontSize: 16,
        marginLeft: 10,
    },
    closeButton: {
        marginTop: 15,
        backgroundColor: Color.btnclr,
        padding: 10,
        borderRadius: 5,
    },
    closeButtonText: {
        color: Color.white,
        fontSize: 16,
        textAlign: 'center',
    },
    checkboxContainerr: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 5,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#D9D9D9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checked: {
        backgroundColor: Color.btnclr,
    },
    innerCheckbox: {
        width: 12,
        height: 12,
        borderRadius: 3,
        backgroundColor: Color.white,
    },
    checkboxText: {
        fontSize: 14,
        marginLeft: 10,
        fontFamily: FontText.light,
        color: Color.clr73,
        letterSpacing: 0.1,
        fontWeight: '500',

    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'rgba(0,0,0,0.5)'
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 30,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        // elevation: 5,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
        fontSize: 14,
        fontFamily: FontText.regular,
        fontWeight: '400',
        color: '#101010',
        lineHeight: 18,
    },
    yes: {
        fontSize: 14,
        fontFamily: FontText.medium,
        fontWeight: '500',
        color: Color.white,
        lineHeight: 18,
    },
    yesContainer: {
        backgroundColor: Color.primary,
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 12
    },
    noContainer: {
        backgroundColor: Color.white,
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 12,
        borderColor: Color.primary,
        borderWidth: 1,
        marginLeft: 15
    },
    btnContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    }
})