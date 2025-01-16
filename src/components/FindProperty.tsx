import { FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Img } from '../utils/ImagePath'
import { useNavigation } from '@react-navigation/native'
import { FontText } from '../utils/CustomFont'
import { Color } from '../utils/colors'
import { MenuProvider } from 'react-native-popup-menu';
import {
    Menu,
    MenuOptions,
    MenuOption,
    MenuTrigger,
} from 'react-native-popup-menu';
import { deviceWidth } from '../utils/utli'

interface CustomCheckboxProps {
    isChecked: boolean;
    onToggle: () => void;
    label: string;
}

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
const FindProperty = () => {
    const navigation = useNavigation();
    const data = [
        {
            id: 1,
            name: 'Asteria Hostel',
            sl: 'SL- Rohit Kumar',
            rent: 'Rent - ₹5000/- ',
            img: Img.hostel,
            location: "Ram Nagar , NT 0872, Katraj",
        },
        {
            id: 2,
            name: 'Asteria Hostel',
            sl: 'SL- Rohit Kumar',
            rent: 'Rent - ₹5000/- ',
            img: Img.hostel,
            location: "Ram Nagar , NT 0872, Katraj",
        },
        {
            id: 3,
            name: 'Asteria Hostel',
            sl: 'SL- Rohit Kumar',
            rent: 'Rent - ₹5000/- ',
            img: Img.hostel,
            location: "Ram Nagar , NT 0872, Katraj",
        },
        {
            id: 4,
            name: 'Asteria Hostel',
            sl: 'SL- Rohit Kumar',
            rent: 'Rent - ₹5000/- ',
            img: Img.hostel,
            location: "Ram Nagar , NT 0872, Katraj",
        },
    ]
    const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
    const [showOptions, setShowOptions] = useState(false);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [modalPosition, setModalPosition] = useState<{ top: number, left: number } | null>(null);

    // const handleMenuOption = (option) => {
    //     console.log('Selected option:', option);
    //     // You can handle the action based on the selected option here
    // };

    const handleMenuOption = (option: string) => {
        setSelectedOption(option);
        console.log('Selected option:', option);
        // You can handle the action based on the selected option here
        setShowOptions(false); // Close the options menu
    };
    const rendetItem = (item: any) => {
        const handleDotClick = (event: any, itemId: number) => {
            const layout = event.nativeEvent.layout;
            if (layout) {
                console.log('Dot Menu Layout:', layout); // Log layout info for debugging
                setModalPosition({ top: layout.y + layout.height, left: layout.x });
                setSelectedItemId(itemId); // Set the selected item ID
                setShowOptions(true); // Show the options menu
            } else {
                console.error('Layout information is undefined');
            }
        };
        return (
            <View style={styles.itemContainer}
            // onPress={() => navigation.navigate('HomeNavigator', {
            //     screen: 'UserDetails',
            // })}
            >
                <View style={{ flexDirection: 'row', alignItems: "center" }}>
                    <View style={styles.imgContainer}>
                        <Image
                            source={item?.img}
                            style={styles.img}
                        />
                    </View>
                    <View>
                        <View style={{ flexDirection: "row", alignItems: "center", width: '80%' }}>
                            <Text style={styles.name}>{item?.name}</Text>
                            <View style={{ marginLeft: "auto", marginRight: 8 }}>
                                <TouchableOpacity
                                    onLayout={(event) => handleDotClick(event, item.id)}
                                // onPress={() => {
                                //     setSelectedItemId(item.id);  // Set the clicked item ID
                                //     setShowOptions(true);  // Show the options menu
                                // }}
                                >
                                    <Image source={Img.dot} style={styles.image} />
                                </TouchableOpacity>

                            </View>
                        </View>

                        <View style={{ paddingVertical: 5 }}>
                            <Text style={styles.phone}>{item?.location}</Text>
                        </View>
                        <View style={{ paddingBottom: 5 }}>
                            <Text style={styles.phone}>{item?.rent}</Text>
                        </View>
                        <View style={{}}>
                            <Text style={styles.sl}>{item?.sl}</Text>
                        </View>
                    </View>
                </View>
            </View>
        )
    }


    return (
        <>
            <FlatList
                contentContainerStyle={{ marginHorizontal: 20, marginTop: 20 }}
                showsVerticalScrollIndicator={false}
                data={data}
                renderItem={({ item }) => rendetItem(item)}
                keyExtractor={(item) => item.id?.toString()}
                ItemSeparatorComponent={() => <View style={{ paddingVertical: 13 }} />}
            />
            {showOptions && selectedItemId != null && modalPosition && modalPosition.top && modalPosition.left &&(
                <Modal
                    transparent={true}
                    animationType="fade"
                    visible={showOptions}
                    onRequestClose={() => setShowOptions(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.optionsMenu}>
                            <View style={styles.checkboxContainer}>
                                <CustomCheckbox
                                    isChecked={selectedOption === 'Delete'}
                                    onToggle={() => handleMenuOption('Delete')}
                                    label="Delete"
                                />
                                <CustomCheckbox
                                    isChecked={selectedOption === 'Edit'}
                                    onToggle={() => handleMenuOption('Edit')}
                                    label="Edit"
                                />
                                <CustomCheckbox
                                    isChecked={selectedOption === 'Full'}
                                    onToggle={() => handleMenuOption('Full')}
                                    label="Full"
                                />
                            </View>
                            <TouchableOpacity
                                style={styles.closeButton}
                                onPress={() => setShowOptions(false)}
                            >
                                <Text style={styles.closeButtonText}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            )}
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
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    optionsMenu: {
        position: 'absolute',
        backgroundColor: Color.white,
        borderRadius: 10,
        padding: 20,
        width: 250,
        alignItems: 'flex-start',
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
})