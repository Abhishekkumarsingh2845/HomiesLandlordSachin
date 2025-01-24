import {
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryBtn from '../../components/PrimaryBtn';
import PrimaryTxtInp from '../../components/PrimaryTxtInp';
import {Color} from '../../utils/colors';
import Account from '../../components/Account';
import {deviceHeight, TopSpace} from '../../utils/utli';
import {FontText} from '../../utils/CustomFont';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../redux/store';
import {userValidation} from '../../redux/user.slice';
import Toast from 'react-native-toast-message';
import {useNavigation} from '@react-navigation/native';

const Login = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [phone, setPhone] = useState<string>('');
  const [loading, setloading] = useState<boolean>(false);
  const [otp, setotp] = useState();
  const navigation = useNavigation();

  const handleNavigation = () => {
    navigation.navigate('LoginSignup', {otp: otp, phoneNum: phone});
  };
  

  const hdLogin = async () => {
    if (!phone) {
      Toast.show({
        type: 'error',
        text1: 'Please enter phone number.',
      });
      return;
    }

    if (phone.length !== 10) {
      Toast.show({
        type: 'error',
        text1: 'Phone number must be exactly 10 digits.',
      });
      return;
    }

    try {
      setloading(true);
      const response = await dispatch(
        userValidation({
          phone: phone,
        }),
      ).unwrap();
      setloading(false);
      if (response?.status === 200 && response?.response?.data?.isExist) {
        setotp(response?.response?.data?.otp);
        Toast.show({
          type: 'success',
          text1: response?.message,
          text2: `Your OTP is: ${response?.response?.data?.otp}`,
        });

        handleNavigation();
      } else {
        Toast.show({
          type: 'error',
          text1: 'User not found.',
          text2: ' Please check your phone number or sign up.',
        });
      }
    } catch (error) {
      console.log('Error during login:', error);
      Toast.show({
        type: 'error',
        text1: 'An error occurred. Please try again later.',
      });
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      <View style={{marginHorizontal: 20}}>
        <Text style={styles.logIn}>Log In</Text>
        <Text style={styles.getthe}>
          Get the opportunity to stay that you dream of at an affordable price
        </Text>
        <Text style={styles.phno}>Phone number</Text>
        <PrimaryTxtInp
          plchldtxt={'Enter your phone number'}
          mrgtop={10}
          plsTxtClr={'#737373'}
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <PrimaryBtn
        txt={'Log In'}
        clr={Color.white}
        bgcolor={Color.primary}
        brdcolor={Color.primary}
        brdwdth={1.5}
        // destination={'LoginSignup'}
        mgntop={
          Platform.OS === 'android' ? deviceHeight / 2 : deviceHeight / 2.2
        }
        onPress={() => hdLogin()}
        loading={loading}
      />

      {/* <PrimaryBtn
                txt={'Continue as a Guest'}
                clr={Color.primary}
                bgcolor={Color.white}
                brdcolor={Color.primary}
                brdwdth={1.5}
                destination={'LoginSignup'}
                mgntop={20}
            /> */}
      <Account
        txt1={"Don't have an account ? "}
        txt2={'Sign Up'}
        dest={'SignUp'}
        mgntop={15}
      />
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
    paddingTop: Platform.OS === 'android' ? TopSpace + 20 : null,
  },
  signup: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  logIn: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 28,
    color: Color.black,
    marginTop: 15,
    fontFamily: FontText.bold,
  },
  getthe: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 19.6,
    color: Color.black,
    marginTop: 15,
    fontFamily: FontText.light,
  },
  phno: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    color: Color.black,
    marginTop: 15,
    fontFamily: FontText.medium,
  },
});
