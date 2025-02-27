import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Img } from '../../../utils/ImagePath';
import { FontText } from '../../../utils/CustomFont';
import { Color } from '../../../utils/colors';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TInput from '../../../components/TInput';
import PrimaryBtn from '../../../components/PrimaryBtn';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../redux/store';
import { subLandLordCreate } from '../../../redux/user.slice';
import Toast from 'react-native-toast-message';

const AddSubLandLord = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();

  const dispatch = useDispatch<AppDispatch>();
  const propId = route?.params?.propertyId
  

  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')

  const handleNavigation = (data: any) => {
    navigation.navigate('PropertyNavigator', {
      screen: 'PropertyDetail',
      params: { data: data },
    });
  };


  const hdCreateSublanlord = async () => {
    if (!name || !email || !phone) {
      Toast.show({
        type: 'success',
        text1: 'Please enter all the fields!'
      })
      return;
    }
    else {
      const res = await dispatch(subLandLordCreate({
        name: name,
        phone: phone,
        email: email,
        propertyAccess: [
          {
            propertyId: propId
          }
        ]
      })).unwrap();
      // console.log("RESPONSEC INSIDE hdCreateSublanlord", JSON.stringify(res))
      if (res?.status === 200) {
        Toast.show({
          type: 'success',
          text1: res?.message
        });
        handleNavigation(res?.response)
      }
      else {
        Toast.show({
          type: 'error',
          text1: res?.message
        })
      }
    }
  }



  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={['#010101', '#484848']}
        style={styles.linearGradient}>
        <View
          style={[
            styles.header,
            {
              paddingTop:
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 15,
            },
          ]}>
          <TouchableOpacity
            style={{ marginHorizontal: 15 }}
            onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Add Sub Landlord</Text>
          </View>
        </View>
      </LinearGradient>
      <View style={{ paddingLeft: '5%', paddingTop: '5%', rowGap: 15 }}>
        <View>
          <Text style={styles.Owner}>Name</Text>
          <TInput placeholder="Name" marginTop={5} value={name}
            onChangeText={setName} />
        </View>
        <View>
          <Text style={styles.Owner}>Email ID</Text>
          <TInput placeholder="Email ID" marginTop={5} value={email}
            onChangeText={setEmail} />
        </View>
        <View>
          <Text style={styles.Owner}>Phone Number</Text>
          <TInput
            placeholder="Phone Number"
            marginTop={5}
            keyboardType="phone-pad"
            returnKeyType="done"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
        </View>
      </View>

      <PrimaryBtn
        txt={'Save'}
        onPress={hdCreateSublanlord}
        clr={Color.white}
        bgcolor={Color.primary}
        mgnBtm={30}
        mgntop={'auto'}
      />
    </View>
  );
};

export default AddSubLandLord;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 100 : 110,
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
  Owner: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#000',
  },
});
