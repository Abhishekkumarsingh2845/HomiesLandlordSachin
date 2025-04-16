import {
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, { useState } from 'react';
import PrimaryBtn from '../../components/PrimaryBtn';
import PrimaryTxtInp from '../../components/PrimaryTxtInp';
import { Color } from '../../utils/colors';
import Account from '../../components/Account';
import { deviceHeight, TopSpace } from '../../utils/utli';
import { FontText } from '../../utils/CustomFont';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { userValidation } from '../../redux/user.slice';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import { showToast, TOAST_TYPE } from '../../utils/Toast';
import WrapperComponent from '../../utils/WrapperComponent';
import { FocusAwareStatusBar } from '../../utils/FocusAwareStatusBar';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { BOTTOM_PADDING_SPACE } from '../../utils/DimensionApi';


const Login = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [phone, setPhone] = useState<string>('');
  const [loading, setloading] = useState<boolean>(false);
  const [otp, setotp] = useState();
  const [isExist, setisExist] = useState();
  const navigation = useNavigation();

  const handleNavigation = () => {
    navigation.navigate('LoginSignup', { otp: otp, phoneNum: phone, isExist: isExist });
    console.log('Passing isExist:', isExist, otp, phone);
  };

  const hdLogin = async () => {
    const regex = /^\d{10}$/;
    if (!phone) {
      showToast(TOAST_TYPE.Error, 'Please enter phone number');
      return;
    }
    else if (regex.test(phone) === false) {
      Toast.show({
        type: 'error',
        text1: 'Please enter valid phone number.',
      });
      return;
    }
    else if (phone.length !== 10) {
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
      // console.log('response>>>>', JSON.stringify(response));
      if (response?.status === 200) {
        setotp(response?.response?.data?.otp);
        setisExist(response?.response?.data?.isExist);
        // Log the state value after setting it in handleNavigation
        console.log('isExistApi :', response?.response?.data?.isExist);

        Toast.show({
          type: 'success',
          text1: response?.message,
          text2: `Your OTP is: ${response?.response?.data?.otp}`,
        });

        handleNavigation();
      }
    } catch (error: any) {
      showToast(TOAST_TYPE.Error, error.message);
    } finally {
      setloading(false);
    }
  };

  return (
    <WrapperComponent>
      <KeyboardAwareScrollView>
        <View style={{ marginHorizontal: 20 }}>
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
            keyboardtype="number-pad"
            maxlength={10}
            multiline={false}
          />
        </View>
      </KeyboardAwareScrollView>

      <PrimaryBtn
        txt={'Log In'}
        clr={Color.white}
        bgcolor={Color.primary}
        brdcolor={Color.primary}
        brdwdth={1.5}
        onPress={() => hdLogin()}
        loading={loading}
        customStyle={{
          marginBottom: BOTTOM_PADDING_SPACE
        }}
      />
    </WrapperComponent>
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
