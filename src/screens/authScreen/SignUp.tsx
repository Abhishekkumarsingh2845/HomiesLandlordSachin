import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
} from 'react-native';
import React, { useState } from 'react';
import PrimaryTxtInp from '../../components/PrimaryTxtInp';
import PrimaryBtn from '../../components/PrimaryBtn';
import Account from '../../components/Account';
import { Color } from '../../utils/colors';
import { deviceHeight, TopSpace } from '../../utils/utli';
import { Img } from '../../utils/ImagePath';
import { FontText } from '../../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { userAuthentication } from '../../redux/user.slice';
import { useDispatch } from 'react-redux';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import WrapperComponent from '../../utils/WrapperComponent';
import { BOTTOM_PADDING_SPACE } from '../../utils/DimensionApi';


const SignUp = ({ route }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setloading] = useState<boolean>(false);

  const navigation = useNavigation();

  const handleNavigation = () => {
    // navigation.navigate('AuthNavigator', {
    //     screen: 'Login',
    // })
    navigation.navigate('Otpverify');

    // navigation.navigate('Login');
  };
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [type] = useState('LandLord');
  const phn = route?.params?.phoneNum;
  console.log('phn.................:', (phn));


  const hdSignUp = async () => {
    const regex = /^[a-zA-Z0-9._%+-]+@(yopmail\.com|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/
    const locRegex = /^[a-zA-Z\s'-]{2,50}$/;
    const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;

    if (!name || !email || !location) {
      Toast.show({
        type: 'error',
        text1: 'Please fill in all fields',
      });
      return;
    }
    else if (!nameRegex.test(name)){
      Toast.show({
        type: 'error',
        text1: 'Please enter valid name',
      });
      return;
    }
    else if (!regex.test(email)){
      Toast.show({
        type: 'error',
        text1: 'Please enter valid email address',
      });
      return;
    }
    else if (!locRegex.test(location)){
      Toast.show({
        type: 'error',
        text1: 'Please enter valid location',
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

      console.log('Response:', JSON.stringify(response));

      if (response?.status === true) {
        Toast.show({
          type: 'success',
          text1: 'Account created successfully!',
        });
        handleNavigation();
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
    <WrapperComponent>
      <KeyboardAwareScrollView
        extraScrollHeight={300}
        contentContainerStyle={{
          paddingHorizontal: '5%',
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Img.goback} style={styles.arrow} />
        </TouchableOpacity>

        <View style={{ marginTop: 20, marginBottom: 10 }}>
          <Text style={styles.create}>Create an account</Text>
          <Text style={styles.getthe}>
            Get the opportunity to stay that you dream of at an affordable price
          </Text>
        </View>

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
        <View style={styles.fullnm}>
          <Text style={styles.txt}>Location </Text>
          <PrimaryTxtInp
            plchldtxt={'Enter your location'}
            mrgtop={5}
            plsTxtClr={'#000'}
            onChangeText={setLocation}
            multiline={false}
            value={location}
          />
          <View style={styles.pinContainer}>
            <Image source={Img.location} style={styles.location} />
          </View>
        </View>
      </KeyboardAwareScrollView>
      <PrimaryBtn
        txt={'Sign Up'}
        bgcolor={Color.primary}
        clr={Color.white}
        onPress={() => hdSignUp()}
        customStyle={{
          marginBottom: BOTTOM_PADDING_SPACE
        }}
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

