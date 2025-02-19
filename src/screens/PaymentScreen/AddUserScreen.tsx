import React, { useState } from 'react';
import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View, TextInput, ScrollView } from 'react-native'
import { Color } from '../../utils/colors'
import { Img } from '../../utils/ImagePath'
import LinearGradient from 'react-native-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FontText } from '../../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'
import PrimaryBtn from '../../components/PrimaryBtn'
import Amenity from '../../components/Amenity';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Wifi from 'react-native-vector-icons/FontAwesome5';
import Pool from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { assignPropertys, searchUser } from '../../redux/property.slice/networks';
import { showToast, TOAST_TYPE } from '../../utils/Toast';

const AddUserScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const [isChecked, setIsChecked] = useState(false);
    const handleCheckboxChange = () => {
        setIsChecked(!isChecked);
    };
    const propertyImages = [
        { id: 1, image: Img.up },
        { id: 2, image: Img.up },
        { id: 3, image: Img.up },

    ];
    const property = [
        { id: 1, image: Img.pool },
        { id: 2, image: Img.pool },
        { id: 3, image: Img.pool },
        { id: 3, image: Img.pool },

    ];

    const [deopvisible, setDropIsVisible] = useState(false);

    const dispatch = useDispatch<AppDispatch>();
    const [loading, setloading] = useState<boolean>(false);
  
  
    
    const [name, setName] = useState('');
    const [assignProperty, setassignProperty] = useState('');
    const [email, setemail] = useState('');
    const [createdBy] = useState('LandLord');

  const [phone, setPhone] = useState<string>('');



  const hdCheck = async () => {
    const regex = /^\d{10}$/;
    
    if (!phone) {
      showToast(TOAST_TYPE.Error, 'Please enter phone number');
      return;
    } else if (regex.test(phone) === false) {
      Toast.show({
        type: 'error',
        text1: 'Please enter valid phone number.',
      });
      return;
    } else if (phone.length !== 10) {
      Toast.show({
        type: 'error',
        text1: 'Phone number must be exactly 10 digits.',
      });
      return;
    }
  
    try {
      setloading(true);
      
      // Corrected here: no extra parentheses
      const response = await searchUser({ phone }).unwrap(); 
      
      console.log('response>>>>', JSON.stringify(response));
      
      if (response?.status === 200) {
        const message = response?.message || 'Default success message';
        Toast.show({
          type: 'success',
          text1: message,
        });
      } else {
        const errorMessage = response?.message || 'Unexpected error occurred';
        Toast.show({
          type: 'error',
          text1: errorMessage,
        });
      }
      
    } catch (error: any) {
      showToast(TOAST_TYPE.Error, error.message);
    } finally {
      setloading(false);
    }
  };
  

     const hdAssigin = async () => {
        const regex = /^[a-zA-Z0-9._%+-]+@(yopmail\.com|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/
        const locRegex = /^[a-zA-Z\s'-]{2,50}$/;
        const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;
    
        // if (!name || !email ) {
        //   Toast.show({
        //     type: 'error',
        //     text1: 'Please fill in all fields',
        //   });
        //   return;
        // }
        // else if (!nameRegex.test(name)){
        //   Toast.show({
        //     type: 'error',
        //     text1: 'Please enter valid name',
        //   });
        //   return;
        // }
        // else if (!regex.test(email)){
        //   Toast.show({
        //     type: 'error',
        //     text1: 'Please enter valid email address',
        //   });
        //   return;
        // }
       
        try {
          setloading(true);
          const response = await dispatch(
            assignPropertys({
                assignProperty,
              name,
              createdBy,
              email,
            }),
          ).unwrap();
          setloading(false);
    
          console.log('Response:', JSON.stringify(response));
    
          if (response?.status === true) {
            Toast.show({
              type: 'success',
              text1: 'Account created successfully!',
            });
            // handleNavigation();
          } else {
            Toast.show({
              type: 'error',
              text1:
                response?.message || 'An error occurred. Please try again later.',
            });
          }
        } catch (error) {
          console.log('Error during sign up:', error);
          Toast.show({
            type: 'error',
            text1: 'An error occurred. Please try again later.',
          });
        }
      };
    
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
                        <Text style={styles.leadTxt}>Add User</Text>
                    </View>

                </View>
            </LinearGradient>
            <ScrollView
                contentContainerStyle={{ padding: 20, paddingTop: 20 }}
                keyboardShouldPersistTaps="handled">
                <View>
                    <Text style={styles.name} >Full Name</Text>
                    <TextInput style={styles.input} onChangeText={setName}
                    placeholder="Full Name" />
                </View>
                <View>
                    <Text style={styles.name}>Phone Number</Text>
                    <TextInput style={styles.input} placeholder="1234567899" onChangeText={setPhone}
                    />
                </View>
                <View >
                    <PrimaryBtn
                        txt="check"
                        // destination=""
                        clr={Color.white}
                        bgcolor={Color.primary}
                        onPress={() => hdCheck()}

                    />
                </View>
                <View>
                    <Text style={styles.name}>Email</Text>
                    <TextInput style={styles.input} placeholder="Email@gmail.com" />
                </View>
                <View>
                    <Text style={styles.name}>Assign Property</Text>

                    <View style={styles.container}>
                        <View style={styles.inputContainer}>
                            <Image
                                source={Img.search}
                                style={styles.searchIcon}
                            />
                            <TextInput
                                placeholder="tanza living hostel - Property no.3"
                            />
                        </View>
                    </View>
                </View>
                <View>
                    <Text style={styles.name}>Property ID</Text>
                    <TextInput style={styles.input} placeholder="548478" />
                </View>
                <View>
                    <Text style={styles.name}>Property Name</Text>
                    <TextInput style={styles.input} placeholder="Stanza living hostel" />
                </View>
                <View>
                    <Text style={styles.name}>Lock In Periods</Text>
                    <TextInput style={styles.input} placeholder="Lcck in Periods" />
                </View>
                <View>
                    <Text style={styles.name}>Property Type</Text>
                    <TextInput style={styles.input} placeholder="Hostel" />
                </View>
                <View>
                    <Text style={[styles.name,{marginBottom:8}]}>Sharing</Text>

                    {/* <TextInput style={styles.input} placeholder="Double Sharing" /> */}
                    <View>
                        <TouchableOpacity style={[styles.content,{marginBottom:10}]} onPress={() => setDropIsVisible(!deopvisible)} >
                            <Text style={[styles.sharing]}>Double Sharing</Text>
                            <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                                <Image
                                    source={Img.rytArrow}
                                    style={[styles.rytArrow, { transform: [{ rotate: deopvisible ? '90deg' : '270deg' }] }]}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>
              

                    {deopvisible && <>
                        <View style={{ flexDirection: "row", alignItems: "center", width: "90%", alignSelf: "center", marginTop: 0, marginBottom: 0}}>
                            <View style={styles.checkboxRow}>
                                <TouchableOpacity onPress={handleCheckboxChange} style={styles.checkbox}>
                                    {isChecked && <View style={styles.innerCheckbox} />}
                                </TouchableOpacity>
                                <Text style={styles.text}>AC</Text>
                            </View>
                            <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                                <Text style={[styles.today, { padding: 4 }, { borderRadius: 4 }]}>6000/-</Text>

                            </View>

                        </View>
                        <View style={{ flexDirection: "row", alignItems: "center", width: "90%", alignSelf: "center", marginTop: 0, marginBottom: 10 }}>
                            <View style={styles.checkboxRow}>
                                <TouchableOpacity onPress={handleCheckboxChange} style={styles.checkbox}>
                                    {isChecked && <View style={styles.innerCheckbox} />}
                                </TouchableOpacity>
                                <Text style={styles.text}>Non-AC</Text>
                            </View>
                            <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto" }}>
                                <Text style={[styles.today, { padding: 4 }, { borderRadius: 4 }]}>6000/-</Text>

                            </View>

                        </View>
                    </>
                    }

                    <TextInput style={styles.input} placeholder="Three Sharing" />
                    <TextInput style={styles.input} placeholder="Five Sharing" />

                </View>
                <View>
                    <Text style={styles.name}>Room Number</Text>
                    <TextInput style={styles.input} placeholder="Room Number" />
                </View>
                <View>
                    <Text style={styles.name}>Building</Text>
                    <TextInput style={styles.input} placeholder="Building no.2" />
                </View>
                <View>
                    <Text style={styles.name}>Monthly Rent charges</Text>
                    <TextInput style={styles.input} placeholder="5000/-" />
                </View>
                <View>
                    <Text style={styles.name}>Property Images</Text>


                    <FlatList
                        horizontal
                        data={propertyImages}
                        renderItem={({ item }) => (
                            <View style={styles.imageContainer}>
                                <Image source={item.image} style={styles.image} />
                            </View>
                        )}
                        keyExtractor={(item, index) => item.id.toString()}
                    />

                </View>
                <View>
                    <Text style={styles.name}>Nearby Places</Text>
                    <TextInput style={styles.input} placeholder="Bakulnagar" />
                </View>
                <View>
                    <Text style={styles.name}>Amenities</Text>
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
                    {/* <FlatList
                        horizontal
                        data={property}
                        renderItem={({ item }) => (
                            <View style={styles.imageContainer}>
                                <Image source={item.image} style={styles.image} />
                            </View>
                        )}
                        keyExtractor={(item, index) => item.id.toString()}
                    /> */}
                </View>
                <View style={{ marginTop: 8 }}>
                    <Text style={styles.name}>Address</Text>
                    <TextInput style={styles.input} placeholder="RAMYA NAGARI , BAKULNAGAR , BIBWEWADI" />
                </View>
                <View>
                    <Text style={styles.name}>Adhar Card Upload</Text>
                    <View style={styles.dottedBorderContainer}>
                        <Image
                            source={Img.upload}
                            style={styles.iconImage}
                        />
                        <Text style={styles.logo}>Upload Documents</Text>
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
                <View style={{ marginTop: 20 }}>
                    <PrimaryBtn
                        txt="Assign"
                        destination=""
                        clr={Color.white}
                        bgcolor={Color.primary}
                        onPress={() => hdAssigin()}

                    />
                </View>

            </ScrollView>
        </View>


    )
}
export default AddUserScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Color.white,
    },
    iconImage: {
        width: 24,
        height: 24,
        resizeMode: "contain",
        marginVertical: 5
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    today: {
        fontFamily: FontText.light,
        fontSize: 10,
        fontWeight: "400",
        lineHeight: 20,
        color: Color.black,
        borderColor: '#D9D9D9',
        borderWidth: 1,
    },
    collapseImg: {
        width: 16,
        height: 16,
        resizeMode: "contain"
    },
    linearGradient: {
        // flex: 1,
        height: 105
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
    img: {
        width: 53,
        height: 56,
        resizeMode: "contain"
    },
    itemContainer: {
        width: '100%',
        alignSelf: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#F0EBEB',
        borderRadius: 12,
        backgroundColor: Color.white,
        paddingVertical: 20,
        boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)'
    },
    name: {
        fontSize: 14,
        fontWeight: '600',
        fontFamily: FontText.medium,
        lineHeight: 18,
        color: Color.black
    },
    image: {
        width: 98,
        height: 85,
        // resizeMode: "contain",
        // tintColor: '#101010'
    },
    callImg: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    },
    phone: {
        fontSize: 10,
        fontWeight: '400',
        fontFamily: FontText.light,
        lineHeight: 12,
        color: '#0094FD'
    },
    hotelImg: {
        width: 15,
        height: 15,
        resizeMode: "contain"
    },
    hotelText: {
        fontSize: 10,
        fontWeight: '500',
        fontFamily: FontText.medium,
        // lineHeight: 12,
        color: Color.plctxtinpt
    }, input: {
        borderWidth: 1,
        borderColor: Color.blacklow,
        borderRadius: 8,
        fontFamily: FontText.light,
        padding: 10,
        marginBottom: 15,
        marginTop: 3,
        color: '#737373',
        backgroundColor: Color.white,
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E6E6E6',
        borderRadius: 8,
        marginTop: 5,
        marginBottom: 5,
        backgroundColor: '#fff',
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    searchIcon: {
        width: 20,  // Icon size
        height: 20, // Icon size
        resizeMode: 'contain', // Make sure icon scales properly
        marginRight: 10,  // Space between icon and TextInput
    },
    containers: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#f8f8f8',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderWidth: 2,
        borderColor: '#D9D9D9',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    checked: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    innerCheckbox: {
        width: 14,
        height: 14,
        backgroundColor: '#fff',
        borderRadius: 2,
    },
    label: {
        fontSize: 16,
        color: '#333',
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'flex-start', // Align elements to the start of the container (left side)
        justifyContent: 'flex-start', // Ensures all elements are aligned to the left
        marginBottom: 10,

    },
    imageContainer: {
        marginRight: 10,
        marginVertical: 10,
        marginEnd:20

    },
    images: { // This should only appear once in the style definition
        width: 100,   // Adjust the image width as needed
        height: 100,  // Adjust the image height as needed
        resizeMode: 'cover',
        borderRadius: 8,  // Optional: rounded corners for the images
    },
    dottedBorderContainer: {
        borderWidth: 2,
        borderColor: '#ccc',
        borderRadius: 8,
        alignItems: 'center',

        marginTop: 5,
        borderStyle: 'dashed', // Apply dotted border style
        padding: 18, // Optional: gives space between the border and the TextInput
    },
    text: {
        color: '#737373'
    },
    amenitycontainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginVertical: 10,
    },
    logo: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: '#7D7D7D'
    },
    btn: {
        alignSelf: "center",
        marginVertical: 10,
        backgroundColor: '#757575',
        borderRadius: 12,
        paddingVertical: 12,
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
    doc: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.medium,
        lineHeight: 20,
        color: Color.white
    },
    nonAc: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.medium,
        lineHeight: 24,
        letterSpacing: 0.1,
        color: Color.clr73
    },

    rytArrow: {
        width: 12,
        height: 12,
        resizeMode: "contain",
        marginRight: 5,
        tintColor:'#5F6368'
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Color.white,
        width: '100%',
        borderRadius: 6,
        height: 50,
        paddingHorizontal: 10,
        borderColor:'#E6E6E6',
        borderWidth:1
    },
    nonActxt: {
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.medium,
        lineHeight: 24,
        color: '#101010',
        letterSpacing: 0.1
    },
    sharing:{
        fontSize: 14,
        fontWeight: "500",
        fontFamily: FontText.regular,
        lineHeight: 18,
        color: Color.clr73,
        letterSpacing: 0.1 
    }
})
