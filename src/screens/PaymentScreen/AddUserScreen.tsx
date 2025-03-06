import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Pressable,
  Linking,
} from 'react-native';
import {Color} from '../../utils/colors';
import {Img} from '../../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FontText} from '../../utils/CustomFont';
import {useNavigation} from '@react-navigation/native';
import PrimaryBtn from '../../components/PrimaryBtn';
import Amenity from '../../components/Amenity';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Wifi from 'react-native-vector-icons/FontAwesome5';
import Pool from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../redux/store';
import ImagePicker from 'react-native-image-crop-picker';
import DocumentPicker from 'react-native-document-picker';

import {
  assignPropertys,
  getPropertyList,
  searchUser,
  viewPropertyDetails,
} from '../../redux/property.slice/networks';
import {showToast, TOAST_TYPE} from '../../utils/Toast';
import {setPropertyList, setSelectedProperty} from '../../redux/food.slice';
import RBSheet from 'react-native-raw-bottom-sheet';
import {Dropdown} from 'react-native-element-dropdown';
import Animated, {SlideInLeft} from 'react-native-reanimated';
import ImageSelectModal from '../../components/ImageSelectModal';
import {getUpload} from '../../redux/complaint.slice';

const intialState = {
  id: '',
  fullName: '',
  phoneNumber: '',
  email: '',
  assignProperty: '',
  propertyId: '',
  propertyName: '',
  lockPeriods: '',
  propertyType: '',
  sharingType: [],
  roomNumber: '',
  building: '',
  monthlyRent: '',
  propertyes: '',
  nearbyPlaces: '',
  address: '',
  landLordId: '',
  property_images: '',
  amenities: '',
};
const allAmenities = [
  {
    name: 'Wi-fi',
    txt: 'Wifi',
    icon: <Wifi name="wifi" size={16} color={'black'} />,
  },
  {
    name: 'Parking',
    txt: 'Parking',
    icon: (
      <Image
        source={Img.parkingicon}
        style={{width: 25, height: 20, resizeMode: 'contain'}}
      />
    ),
  },
  {
    name: 'Gym',
    txt: 'Gym',
    icon: (
      <Image
        source={Img.gymicon}
        style={{width: 25, height: 20, resizeMode: 'contain'}}
      />
    ),
  },
  {
    name: 'Pool',
    txt: 'Pool',
    icon: <Pool name="pool" size={19} color={'black'} />,
  },
];

const AddUserScreen = () => {
  const [iState, updateState] = useState(intialState);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [foodMenu, setFoodMenu] = useState([]);
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [landLordIds, setLandLordId] = useState('');

  const {
    id,
    fullName,
    phoneNumber,
    email,
    assignProperty,
    propertyName,
    lockPeriods,
    propertyType,
    sharingType,
    roomNumber,
    building,
    monthlyRent,
    propertyes,
    nearbyPlaces,
    address,
    landLordId,
    property_images,
    amenities,
    propertyId
  } = iState;
  const [deopvisible, setDropIsVisible] = useState<number>(-1);
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState<boolean>(false);
  const [loadings, setLoadings] = useState<boolean>(false);
  const [createdBy] = useState('LandLord');
  const [viewOneData, setViewOneData] = useState([]);
  const [error, setError] = useState<string | null>(null);
  const [leadRequests, setLeadRequests] = useState([]);
  const [sharingId, setSharingId] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [uploadType, setUploadType] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleRadioButtonChange = (id: number, sharingId: number) => {
    setSelectedId(id);
    setSharingId(sharingId);
    console.log('Selected ID:', id, '==============', sharingId);
  };

  const handleSharingChange = item => {
    setSharingMenu(item.value);

    // Find selected sharing option
    const selectedOption = setViewOneData?.sharing?.find(
      option => option._id === item.value,
    );

    if (selectedOption) {
      setRentDetails({
        withAC: selectedOption.rentPerPerson.withAC,
        withoutAC: selectedOption.rentPerPerson.withoutAC,
      });
    }
  };

  useEffect(() => {
    const fetchPropertyList = async () => {
      try {
        const response = await getPropertyList();
        console.log('API Response:----', response.response);
        if (response?.response) {
          setLeadRequests(response.response);
          let tempProperty = response.response.map((item: any) => ({
            label: item?.property_name,
            value: item?._id,
            landId: item?.landLordId,
          }));

          setFoodMenu(tempProperty);
          console.log('checkproperty', tempProperty);
        } else {
          setError('Invalid response structure');
        }
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch lead requests');
        setLoading(false);
      }
    };

    fetchPropertyList();
  }, []);
  console.log('valuesvalues:', value);

  useEffect(() => {
    if (value) {
      viewOneLeave(value);
    }
  }, [value]);

  const viewOneLeave = async (selectedPropertyID: string) => {
    if (!selectedPropertyID) {
      console.log('Property ID is missing');
      return;
    }

    setLoading(true);
    try {
      const response = await viewPropertyDetails(selectedPropertyID);
      if (response && response.status) {
        const properties = response?.response?.property?.[0];
        setViewOneData(properties);
        updateState(prev => ({
          ...prev,
          id: properties?._id,
          propertyName: properties?.address,
          propertyId: properties.property_id,
          lockPeriods: properties.lock_in_period,
          propertyType: properties.property_type,
          sharingType: properties?.sharing,
          roomNumber: properties.rooms_in_hostel, // Correct field
          building: properties.building,
          monthlyRent: properties.monthlyRent || '', // Check if `monthlyRent` exists
          propertyes: properties.property_id,
          nearbyPlaces:
            properties?.near_by_places?.map(place => place?.place_name) || [],
          address: properties.address,
          landLordId: properties?.landLordId,
          property_images: properties?.property_images || [],
          amenities: properties?.availableAmenities,

        }));
      }
    } catch (err) {
      setError('Error fetching property details');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const openFile = async () => {
    const url = selectedFile;

    console.log('URL to open:', url);

    try {
      await Linking.openURL(url);
      console.log('URL opened successfully!');
    } catch (error) {
      console.error('Error opening URL:', error);
    }
  };

  const hdCheck = async () => {
    console.log('hdCheck triggered');

    const regex = /^\d{10}$/;

    // if (!phone) {
    //   showToast(TOAST_TYPE.Error, 'Please enter phone number');
    //   console.log('Validation failed: No phone number');
    //   return;
    // } else if (!regex.test(phone)) {
    //   showToast(TOAST_TYPE.Error, 'Please enter a valid phone number.');
    //   console.log('Validation failed: Invalid phone number');
    //   return;
    // }

    try {
      setLoadings(true);
      const response = await searchUser({phone: phoneNumber});
      if (response && response?.status) {
        updateState(prev => ({
          ...prev,
          fullName: response?.response?.name,
          email: response?.response?.email,
        }));
      } else {
        showToast(TOAST_TYPE.Error, response?.message ?? 'User not found');
      }
    } catch (error: any) {
      showToast(TOAST_TYPE.Error, error.message || 'An error occurred');
    } finally {
      setLoadings(false);
    }
  };

  const handleFileSelection = async () => {
    try {
      const media = await DocumentPicker.pick({
        type: [
          DocumentPicker.types.pdf,
          DocumentPicker.types.plainText,
          DocumentPicker.types.doc,
          DocumentPicker.types.docx,
          DocumentPicker.types.allFiles,
        ],
      });

      console.log('Selected Media:', media);
      const filePath = media[0].uri;
      const fileName = media[0].name;
      const fileType = media[0].type;

      const formData = new FormData();
      formData.append('file', {
        uri: filePath,
        type: fileType,
        name: fileName,
      });

      // Upload file
      const response = await dispatch(getUpload(formData)).unwrap();
      console.log('Response in handleFileSelection', response);

      if (response && response.status === 200) {
        Toast.show({
          type: 'success',
          text1: 'File uploaded successfully!',
        });

        setSelectedFile(response.response?.[0]);

        setTimeout(() => {
          console.log('Updated selectedFile:', response.response?.[0]);
        }, 500); // Adding a small delay to ensure state update

        setModalVisible(false);
      } else {
        Toast.show({
          type: 'error',
          text1: 'Please try again!',
        });
        setModalVisible(false);
      }
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        console.log('User canceled file picker');
      } else {
        console.error('File selection error:', error);
        Toast.show({
          type: 'error',
          text1: 'File selection failed. Please try again.',
        });
      }
    }
  };

  const openModal = (type: string) => {
    setUploadType(type);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  const chooseCamera = () => {
    ImagePicker.openCamera({
      mediaType: uploadType === 'propertyVideo' ? 'video' : 'photo',
      width: 300,
      height: 400,
      cropping: uploadType === 'propertyVideo' ? false : true,
    }).then(image => {
      console.log('image inside Camera', image);
      // handleImageUpload(image);
      closeModal();
    });
  };

  const chooseImageFromGallery = () => {
    ImagePicker.openPicker({
      mediaType: uploadType === 'propertyVideo' ? 'video' : 'photo',
      width: 300,
      height: 400,
      cropping: uploadType === 'propertyVideo' ? false : true,
      // multiple: uploadType === 'propertyImage' ? true : false
    }).then(image => {
      console.log('image inside gallery', image);
      // handleImageUpload(image);
      // if (uploadType === 'propertyImage' && Array.isArray(image)) {
      //     // Handle multiple images
      //     handleMultipleImageUpload(image);
      // } else {
      //     // Handle single image or video
      //     handleImageUpload(image);
      // }
      closeModal();
    });
  };

  // const filteredAmenities = allAmenities.map(amenity => {
  //   if (amenities?.map(item => item.toLowerCase()).includes(amenity.name.toLowerCase())) {
  //     return amenity; // Match found, return the full amenity object (icon + text)
  //   } else {
  //     return { ...amenity, icon: null }; // No match, keep text but remove icon
  //   }
  // });
  const filteredAmenities = allAmenities.map(amenity => {
    if ((amenities || []).map(item => item.toLowerCase()).includes(amenity.name.toLowerCase())) {
      return amenity; // Match found, return full amenity object (icon + text)
    } else {
      return { ...amenity, icon: null }; // No match, keep text but remove icon
    }
  });
  
  const handleNavigation = () => {
    navigation.navigate('UserManagement');
  };

  const hdAssigin = async () => {
    const regex =
      /^[a-zA-Z0-9._%+-]+@(yopmail\.com|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;
    const locRegex = /^[a-zA-Z\s'-]{2,50}$/;
    const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;
    const regexs = /^\d{10}$/;

    try {
      setLoading(true);

      const response = await assignPropertys({
        name: fullName,
        phone: phoneNumber,
        propertyId: value,
        landlordId: landLordIds,
        sharingTypeId: sharingId,
        selectedRoomDetailID: selectedId,
        documents: {
          studentAadhar: selectedFile,
        },
      });

      setLoading(false);

      console.log('Response:', JSON.stringify(response));

      if (response?.status === true) {
        Toast.show({
          type: 'success',
          text1: 'Account created successfully!',
        });

        // Navigate to UserManagement screen after success
        handleNavigation();
      } else {
        Toast.show({
          type: 'error',
          text1: 'Please add user', // Show error message if API fails
        });
      }
    } catch (error) {
      setLoading(false);
      console.log('Error during sign up:', error);
      Toast.show({
        type: 'error',
        text1: 'An error occurred. Please try again later.',
      });
    }
  };

  const RadioButton = ({
    label,
    selected,
    onPress,
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={1}
        style={styles.radioContainer}
        onPress={onPress}>
        <View style={styles.radioCircle}>
          {selected && <View style={styles.radioCircle2}></View>}
        </View>
        <Text style={styles.radioLabel}>{label}</Text>
      </TouchableOpacity>
    );
  };

  const onChangeHandler = (key: string, value: string) => {
    updateState(prev => ({
      ...prev,
      [key]: value,
    }));
  };
  console.log('-----sharing------', sharingType);
  // const filteredAmenities = allAmenities.filter(
  //   amenity => amenities.includes(amenity.name), // Case-sensitive match
  // );

  console.log('amenities--->', amenities);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      <LinearGradient
        colors={['#010101', '#484848']}
        style={styles.linearGradient}>
        <View
          style={[
            styles.header,
            {
              paddingTop:
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40,
            },
          ]}>
          <TouchableOpacity
            style={{marginHorizontal: 15}}
            onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Add User</Text>
          </View>
        </View>
      </LinearGradient>
      <ScrollView
        contentContainerStyle={{padding: 20, paddingTop: 20}}
        keyboardShouldPersistTaps="handled">
        <View>
          <Text style={styles.name}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={text => onChangeHandler('fullName', text)}
            placeholder="Full Name"
          />
        </View>
        <View>
          <Text style={styles.name}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            maxLength={10}
            placeholder="Please enter the phone number"
            onChangeText={text => onChangeHandler('phoneNumber', text)}
          />
        </View>

        <Pressable
          onPress={hdCheck}
          style={({pressed}) => [
            {
              alignSelf: 'flex-start',
              borderRadius: 8,
              alignItems: 'center',
              marginBottom: 15,
              borderWidth: 2,
              justifyContent: 'center',
              borderColor: Color.primary,
              minWidth: 130,
              minHeight: 40,
            },
            pressed && {opacity: 0.7},
          ]}>
          {loading ? (
            <ActivityIndicator size={20} color={Color.primary} />
          ) : (
            <Text
              style={{
                color: Color.primary,
                fontSize: 13,
                fontFamily: FontText.medium,
              }}>
              Search User
            </Text>
          )}
        </Pressable>
        <View>
          <Text style={styles.name}>Email</Text>

          <TextInput
            style={styles.input}
            value={email}
            onChangeText={text => onChangeHandler('email', text)}
            placeholder="Email@gmail.com"
          />
        </View>
        {/* <TouchableOpacity
            style={styles.container}
            onPress={() => bottomSheetRef.current.open()}>
            <View style={styles.inputContainer}>
              <Text>
                {selectedProperty?.propertyName ?? 'No Property Selected Yet'}
              </Text>
            </View>
          </TouchableOpacity> */}
        <View>
          <Text style={styles.name}>Assign Property</Text>
          <Dropdown
            style={[
              styles.dropdown,
              {
                width: '100%',
                borderWidth: 2,
                borderColor: Color.blacklow,
                paddingHorizontal: 3,
                marginVertical: 10,
              },
              isFocus && {borderColor: Color.blacklow},
            ]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={foodMenu}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={
              !isFocus ? 'Stanza living hostel - Property no.3' : '...'
            }
            searchPlaceholder="Search..."
            value={value}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={item => {
              setValue(item.value);
              setLandLordId(item.landId);
              console.log('Selected Item:', item.landId);
            }}
          />
        </View>
        <View>
          <Text style={styles.name}>Property ID</Text>
          <TextInput style={styles.input}
                      value={propertyId}

           placeholder="548478" />
        </View>ß
        <View>
          <Text style={styles.name}>Property Name</Text>
          <TextInput
            style={styles.input}
            value={propertyName}
            onChangeText={text => onChangeHandler('propertyName', text)}
            placeholder="Stanza living hostel"
          />
        </View>
        <View>
          <Text style={styles.name}>Lock In Periods</Text>

          <TextInput
            style={styles.input}
            value={lockPeriods}
            onChangeText={text => onChangeHandler('lockPeroid', text)}
            placeholder="Lcck in Periods"
          />
        </View>
        <View>
          <Text style={styles.name}>Property Type</Text>
          <TextInput
            style={styles.input}
            value={propertyType}
            onChangeText={text => onChangeHandler('propertyType', text)}
            placeholder="Hostel"
          />
        </View>
        {/* <View>
          <Text style={styles.name}>Sharing</Text>
          <Dropdown
            style={[
              styles.dropdown,
              {
                borderWidth: 2,
                borderColor: Color.blacklow,
                paddingHorizontal: 3,
                marginVertical: 10,
              },
              isFocus && {borderColor: Color.blacklow},
            ]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={sharingMenu}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={!isFocus ? 'Sharing Type' : '...'}
            searchPlaceholder="Search..."
            value={value}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={item => {
              setSharing(item.value);
              setIsFocus(false);
            }}
          />
        </View> */}
        {/* *************KAAM CHLRARHA**** */}
        <View>
          <Text style={[styles.name, {marginBottom: 8}]}>Sharing</Text>
          {sharingType?.length > 0 ? (
            sharingType?.map((item: any, index: number) => {
              console.log('Inner object:', item);
              return (
                <>
                  <TouchableOpacity
                    activeOpacity={1}
                    style={[styles.content, {marginBottom: 10}]}
                    onPress={() =>
                      setDropIsVisible(prev => (prev == index ? -1 : index))
                    }>
                    <Text style={[styles.sharing]}>{item?.sharingType}</Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginLeft: 'auto',
                      }}>
                      <Image
                        source={Img.rytArrow}
                        style={[
                          styles.rytArrow,
                          {
                            transform: [
                              {rotate: deopvisible ? '90deg' : '270deg'},
                            ],
                          },
                        ]}
                      />
                    </View>
                  </TouchableOpacity>
                  {deopvisible == index && (
                    <>
                      {item?.details?.map((inner: any, inx: number) => {
                        return (
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              width: '90%',
                              alignSelf: 'center',
                              marginTop: 0,
                              marginBottom: 0,
                            }}>
                            <View style={styles.radioButtonRow}>
                              <RadioButton
                                selected={selectedId === inner?._id}
                                onPress={() =>
                                  handleRadioButtonChange(inner?._id, item?._id)
                                }
                              />
                              <Text style={styles.text}>{inner?.roomType}</Text>
                            </View>
                            {/* <Text style={styles.text}>{inner?.roomType}</Text> */}

                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                marginLeft: 'auto',
                              }}>
                              <Text
                                style={[
                                  styles.today,
                                  {padding: 4},
                                  {borderRadius: 4},
                                ]}>{`${inner?.amount}/${inner?.periodType}`}</Text>
                            </View>
                          </View>
                        );
                      })}
                    </>
                  )}
                </>
              );
            })
          ) : value != null ? (
            <Animated.Text
              entering={SlideInLeft.duration(400)}
              style={{
                fontSize: 14,
                fontFamily: FontText.medium,
                color: Color.primary,
                alignSelf: 'center',
                marginTop: 15,
              }}>
              No Sharing Availble on this PG
            </Animated.Text>
          ) : (
            <></>
          )}
        </View>
        {/* ************* */}
        <View>
          <Text style={styles.name}>Room Number</Text>
          <TextInput
            style={styles.input}
            value={roomNumber}
            onChangeText={text => onChangeHandler('roomNUmber', text)}
            placeholder="Room Number"
          />
        </View>
        <View>
          <Text style={styles.name}>Building</Text>
          <TextInput
            style={styles.input}
            value={building}
            onChangeText={text => onChangeHandler('Building', text)}
            placeholder="Building no.2"
          />
        </View>
        <View>
          <Text style={styles.name}>Monthly Rent charges</Text>
          <TextInput
            style={styles.input}
            value={monthlyRent}
            onChangeText={text => onChangeHandler('monthlyRent', text)}
            placeholder="5000/-"
          />
        </View>
        <View>
          <Text style={styles.name}>Property Images</Text>

          <FlatList
            horizontal
            data={property_images}
            renderItem={({item}) => (
              <View style={styles.imageContainer}>
                <Image
                  source={{uri: item}}
                  style={styles.image}
                  onError={e => console.log('error on Image', e)}
                />
              </View>
            )}
            keyExtractor={(item, index) => index.toString()} // Use index since URLs don't have an `id`
          />
        </View>
        <View>
          <Text style={styles.name}>Nearby Places</Text>
          <TextInput
            style={styles.input}
            value={Array.isArray(nearbyPlaces) && nearbyPlaces?.join(', ')}
            onChangeText={text => onChangeHandler('nearbyPlace', text)}
            placeholder="Bakulnagar"
          />
        </View>
        <View>
    <Text style={styles.name}>Amenities</Text>

    <View style={styles.amenitycontainer}>
      {filteredAmenities.length > 0 ? (
        filteredAmenities.map((amenity, index) => (
          <View key={index} style={styles.amenityBox}>
            {amenity.icon ? amenity.icon : null}
            <Text style={styles.amenityText}>{amenity.txt}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.noAmenityText}>No amenities available</Text>
      )}
    </View>
  </View>
        <View>
          {/* <Text style={styles.name}>Amenities</Text> */}

          {/* <View style={styles.amenitycontainer}>
            {Array.isArray(amenities) &&
              amenities?.map((amenity, index) => (
                <Text
                  style={{
                    backgroundColor: 'white',
                    borderRadius: 10,
                    width: 59,
                    height: 45,
                    textAlign: 'center',
                    textAlignVertical: 'center', // For Android vertical alignment
                  }}>
                  {amenity}
                </Text>
              ))}
          </View> */}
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
        <View style={{marginTop: 8}}>
          <Text style={styles.name}>Address</Text>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={text => onChangeHandler('address', text)}
            placeholder="RAMYA NAGARI , BAKULNAGAR , BIBWEWADI"
          />
        </View>

        <View>
          <View>
            <View style={{marginTop: 0}}>
              <Text style={styles.logo}>Adhar Card Upload</Text>
            </View>

            <View style={[styles.logoContainer, {marginVertical: 10}]}>
              <View style={{marginVertical: 15, alignSelf: 'center'}}>
                {selectedFile ? (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginVertical: 10,
                      marginHorizontal: 20,
                    }}>
                    <Image
                      source={Img.doc}
                      style={{
                        width: 90,
                        height: 90,
                        marginRight: 8,
                        borderRadius: 10,
                      }}
                    />

                    <TouchableOpacity
                      onPress={() => setSelectedFile(null)}
                      style={{
                        position: 'absolute',
                        top: -10,
                        left: -5,
                        backgroundColor: Color.white,
                        padding: 5,
                        borderRadius: 50,
                        width: 25,
                        height: 25,
                      }}>
                      <Image
                        source={Img.cancel}
                        style={{width: 15, height: 15, tintColor: Color.black}}
                      />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity onPress={handleFileSelection}>
                    <Image style={styles.uploadImg} source={Img.upload} />
                    <View style={{marginVertical: 10}}>
                      <Text style={styles.uploadTxt}>Upload Documents</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>

          {selectedFile && (
            <View style={styles.btn}>
              <View style={styles.sunContent}>
                <Text style={styles.doc}>Document.jpg</Text>
                <View style={styles.delContainer}>
                  <TouchableOpacity onPress={openFile}>
                    <Image source={Img.eye} style={styles.eyeImg} />
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => setSelectedFile(null)}>
                    <Image source={Img.dlt} style={styles.eyeImg} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={{marginTop: 20}}>
          <PrimaryBtn
            txt="Assign"
            clr={Color.white}
            bgcolor={Color.primary}
            onPress={() => {
              hdAssigin(); // First function call
            }}
          />
        </View>

        <ImageSelectModal
          isVisible={isModalVisible}
          closeModal={closeModal}
          chooseCamera={chooseCamera}
          chooseImageFromGallery={chooseImageFromGallery}
        />
      </ScrollView>
    </View>
  );
};
export default AddUserScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  iconImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginVertical: 5,
  },
  uploadImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  uploadTxt: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#7D7D7D',
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  today: {
    fontFamily: FontText.light,
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 20,
    color: Color.black,
    borderColor: '#D9D9D9',
    borderWidth: 1,
  },
  collapseImg: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  linearGradient: {
    // flex: 1,
    height: 105,
  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: Color.white,
  },
  leadTxt: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#F1F1F1',
  },
  setting: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  img: {
    width: 53,
    height: 56,
    resizeMode: 'contain',
  },
  itemContainer: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    backgroundColor: Color.white,
    paddingVertical: 20,
    boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black,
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
    resizeMode: 'contain',
  },
  phone: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: FontText.light,
    lineHeight: 12,
    color: '#0094FD',
  },
  hotelImg: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
  },
  hotelText: {
    fontSize: 10,
    fontWeight: '500',
    fontFamily: FontText.medium,
    // lineHeight: 12,
    color: Color.plctxtinpt,
  },
  input: {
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
    width: 20, // Icon size
    height: 20, // Icon size
    resizeMode: 'contain', // Make sure icon scales properly
    marginRight: 10, // Space between icon and TextInput
  },
  containers: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
  },
  iconStyle: {
    width: 30,
    height: 20,
    marginRight: 18,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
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
    marginEnd: 20,
  },
  images: {
    // This should only appear once in the style definition
    width: 100, // Adjust the image width as needed
    height: 100, // Adjust the image height as needed
    resizeMode: 'cover',
    borderRadius: 8, // Optional: rounded corners for the images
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
    color: '#737373',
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
    color: '#7D7D7D',
  },
  btn: {
    alignSelf: 'center',
    marginVertical: 10,
    backgroundColor: '#757575',
    borderRadius: 12,
    paddingVertical: 12,
    width: '95%',
    paddingHorizontal: 15,
  },
  eyeImg: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    tintColor: Color.white,
    marginLeft: 10,
  },
  sunContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  delContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  doc: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: Color.white,
  },
  nonAc: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.medium,
    lineHeight: 24,
    letterSpacing: 0.1,
    color: Color.clr73,
  },

  rytArrow: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
    marginRight: 5,
    tintColor: '#5F6368',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Color.white,
    width: '100%',
    borderRadius: 6,
    height: 50,
    paddingHorizontal: 10,
    borderColor: '#E6E6E6',
    borderWidth: 1,
  },
  nonActxt: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.medium,
    lineHeight: 24,
    color: '#101010',
    letterSpacing: 0.1,
  },
  sharing: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.regular,
    lineHeight: 18,
    color: Color.clr73,
    letterSpacing: 0.1,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Color.primary,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircle2: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Color.primary,
  },
  radioSelected: {backgroundColor: '#007bff'},
  radioLabel: {fontSize: 16, color: '#000'},
  dropdown: {
    width: '95%',
    height: 50,
    borderWidth: 0,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: Color.white,
  },
  icon: {
    marginRight: 5,
  },
  placeholderStyle: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.light,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  selectedTextStyle: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.light,
    lineHeight: 18,
    letterSpacing: 0.1,
    color: Color.clr73,
    paddingLeft: 8,
  },
  radioButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  texts: {
    fontSize: 16,
  },
  todays: {
    fontSize: 14,
    backgroundColor: '#eee',
  },
  logoContainer: {
    backgroundColor: Color.white,
    borderColor: '#E6E6E6',
    borderWidth: 2,
    borderStyle: 'dashed',
    width: '95%',
    borderRadius: 12,
  },
  amenitycontainers: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  amenityBox: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    width: 59,
    height: 45,
    padding: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
    margin:5
  },
  amenityText: {
    fontSize: 12,
    marginTop: 5,
  },
  noAmenityText: {
    fontSize: 14,
    color: 'gray',
  },
});
