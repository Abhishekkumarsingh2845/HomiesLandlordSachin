import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import PrimaryTxtInp from '../../components/PrimaryTxtInp';
import PrimaryBtn from '../../components/PrimaryBtn';
import Account from '../../components/Account';
import { Color } from '../../utils/colors';
import { deviceHeight, TopSpace } from '../../utils/utli';
import { Img } from '../../utils/ImagePath';
import { FontText } from '../../utils/CustomFont';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { userAuthentication } from '../../redux/user.slice';
import { useDispatch } from 'react-redux';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import WrapperComponent from '../../utils/WrapperComponent';
import { BOTTOM_PADDING_SPACE } from '../../utils/DimensionApi';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import "react-native-get-random-values";
import { AppDispatch } from '../../redux/store';
import { check, PERMISSIONS, request } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import Geocoding from 'react-native-geocoding';
Geocoding.init("AIzaSyA8KBPjCEIBIU0ujqQ7bacaQ5-dK2bUi7E");

const SignUp = ({ route }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setloading] = useState<boolean>(false);
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [type] = useState('LandLord');
  const phn = route?.params?.phoneNum;
  const placesRef = useRef(null);

  const handleNavigation = () => {
    navigation.navigate('Otpverify');
  };

  const hdSignUp = async () => {
    const regex = /^[a-zA-Z0-9._%+-]+@(yopmail\.com|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;
    const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;

    if (!name || !email || !location) {
      Toast.show({
        type: 'error',
        text1: 'Please fill all fields',
      });
      return;
    }
    else if (!nameRegex.test(name)) {
      Toast.show({
        type: 'error',
        text1: 'Please enter valid name',
      });
      return;
    }
    else if (!regex.test(email)) {
      Toast.show({
        type: 'error',
        text1: 'Please enter valid email address',
      });
      return;
    }

    try {
      setloading(true);
      const response = await dispatch(
        userAuthentication({
          phone: phn,
          name,
          type,
          email,
          location,
        }),
      ).unwrap();
      
      setloading(false);
      if (response?.status === true) {
        Toast.show({
          type: 'success',
          text1: 'Account created successfully!',
        });
        handleNavigation();
      } else {
        Toast.show({
          type: 'error',
          text1: response?.message || 'An error occurred. Please try again later.',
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

  // Handle location updates from both sources
  useEffect(() => {
    if (placesRef.current && location) {
      placesRef.current.setAddressText(location);
    }
  }, [location]);

  const requestLocationPermission = async () => {
    try {
      const permissionStatus = await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
      if (permissionStatus === 'granted') {
        getCurrentPosition();
      } else {
        const result = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        if (result === 'granted') {
          getCurrentPosition();
        } else {
          Alert.alert('Permission Denied', 'Please enable location permissions in settings.');
        }
      }
    } catch (error) {
      console.error('Permission request error', error);
    }
  };

  const getCurrentPosition = () => {
    Geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const response = await Geocoding.from(latitude, longitude);
          const address = response.results[0].formatted_address;
          setLocation(address);
          if (placesRef.current) {
            placesRef.current.setAddressText(address);
            placesRef.current.blur();
          }
        } catch (error) {
          console.error("Reverse Geocoding Error:", error);
          Toast.show({
            type: 'error',
            text1: 'Could not fetch your location details',
          });
        }
      },
      (error) => {
        console.error("Geolocation Error:", error);
        Toast.show({
          type: 'error',
          text1: 'Could not get your current location',
        });
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  return (
    <WrapperComponent>
      <KeyboardAwareScrollView
        extraScrollHeight={300}
        contentContainerStyle={{ paddingHorizontal: '5%' }}
      >
        {/* Back button and header */}
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Img.goback} style={styles.arrow} />
        </TouchableOpacity>
        <View style={{ marginTop: 20, marginBottom: 10 }}>
          <Text style={styles.create}>Create an account</Text>
          <Text style={styles.getthe}>
            Get the opportunity to stay that you dream of at an affordable price
          </Text>
        </View>

        {/* Name Input */}
        <View style={styles.fullnm}>
          <Text style={styles.txt}>Full Name*</Text>
          <PrimaryTxtInp
            plchldtxt={'Enter Name'}
            onChangeText={setName}
            mrgtop={5}
            plsTxtClr={'#000'}
            multiline={false}
            value={name}
          />
        </View>

        {/* Email Input */}
        <View style={styles.fullnm}>
          <Text style={styles.txt}>Email</Text>
          <PrimaryTxtInp
            plchldtxt={'Email address'}
            mrgtop={5}
            plsTxtClr={'#000'}
            onChangeText={setEmail}
            multiline={false}
            value={email?.trim()}
          />
        </View>

        {/* Location Input with Google Places */}
        <View style={styles.fullnm}>
          <Text style={styles.txt}>Location</Text>
          <GooglePlacesAutocomplete
            ref={placesRef}
            placeholder='Enter Location'
            onPress={(data, details = null) => {
              const address = details?.formatted_address || data.description;
              setLocation(address);
            }}
            textInputProps={{
              onChangeText: (text) => setLocation(text),
              value: location
            }}
            query={{
              key: 'AIzaSyA8KBPjCEIBIU0ujqQ7bacaQ5-dK2bUi7E',
              language: 'en',
            }}
            fetchDetails={true}
            styles={{
              textInputContainer: {
                marginTop: 5,
                backgroundColor: Color.white,
                width: '100%',
                borderWidth: 1,
                borderRadius: 10,
                paddingVertical: 3,
                borderColor: '#E6E6E6',
              },
              textInput: {
                height: 38,
                color: '#5d5d5d',
                fontSize: 14,
                backgroundColor: Color.white
              },
              listView: {
                width: '95%',
                borderWidth: 0.6,
                borderColor: Color.white,
                zIndex: 9999,
                elevation: 9999,
              },
            }}
          />
          <TouchableOpacity 
            style={styles.pinContainer} 
            onPress={requestLocationPermission}
          >
            <Image source={Img.location} style={styles.location} />
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>

      {/* Sign Up Button */}
      <PrimaryBtn
        txt={'Sign Up'}
        bgcolor={Color.primary}
        clr={Color.white}
        onPress={hdSignUp}
        customStyle={{ marginBottom: BOTTOM_PADDING_SPACE }}
      />
    </WrapperComponent>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? TopSpace + 20 : null,
  },
  arrow: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginTop: 10,
    tintColor: '#878787',
  },
  create: {
    fontFamily: FontText.bold,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 28,
    color: Color.black,
    marginTop: 15,
  },
  getthe: {
    fontFamily: FontText.light,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 19,
    color: '#787878',
    marginTop: 10,
  },
  fullnm: {
    marginVertical: 10,
  },
  txt: {
    fontFamily: FontText.medium,
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 20,
    color: Color.black,
  },
  location: {
    width: 14,
    height: 20,
    resizeMode: 'contain',
  },
  pinContainer: {
    position: 'absolute',
    right: 10,
    top: 40,
  },
  bottomContent: {
    position: 'absolute',
    bottom: 25,
    width: '100%',
    alignSelf: 'center',
  },
});

