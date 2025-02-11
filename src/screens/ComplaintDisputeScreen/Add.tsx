import {
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { Color } from '../../utils/colors';
import { Img } from '../../utils/ImagePath'; // Ensure your images are in this file
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import PrimaryBtn from '../../components/PrimaryBtn';

import TransactionCard from '../../components/TransactionCard';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import Toast from 'react-native-toast-message';
import { getDisputelandLord } from '../../redux/complaint.slice';

const Add = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setloading] = useState<boolean>(false);
  const userTemp = useSelector((state: RootState) => state.profile.userProfile);
  console.log('bhswjnjwwjnwjnwj', userTemp)

  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const [disputeDescription, setDisputeDescription] = useState('');

  const handlePress = () => {
    AddDispute();
  }
  const handleNavigation = () => {
    navigation.navigate('Disputes');
  }

  const AddDispute = async () => {
    const regex = /^[^\s].*[^\s]$|^$/;
    if (!disputeDescription || disputeDescription?.length === 0 || !regex.test(disputeDescription)) {
      Toast.show({
        type: 'error',
        text1: 'Please add valid dispute'
      });
      return;
    }
    try {
      setloading(true);
      const response = await dispatch(
        getDisputelandLord({
          propertyId: '6773a25f51be0fa4b0c3d953',
          landLordName: userTemp?.data.name || '',
          propertyName: userTemp?.data.name,
          dispute_description: disputeDescription,
          sendBy: 'landLord',
        }),
      ).unwrap();
      console.log('Response from add dispute:', JSON.stringify(response));

      setloading(false);
      if (response?.status === true) {
        Toast.show({
          type: 'success',
          text1: response?.message
        });
        handleNavigation();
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
            style={{ marginHorizontal: 15 }}
            onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Add</Text>
          </View>
        </View>
      </LinearGradient>
      <View style={styles.containers}>
        <Text style={styles.name}>Reason</Text>
        <TextInput
          style={styles.input}
          placeholder="Description/Reasons of Leave request"
          numberOfLines={7}
          multiline={true}
          value={disputeDescription}
          onChangeText={setDisputeDescription}
        />
      </View>
      <View
        style={{
          position: 'absolute',
          bottom: 30,
          width: '100%',
          alignItems: 'center',
        }}>
        <PrimaryBtn
          txt="Submit"
          destination=""
          clr={Color.white}
          onPress={() => handlePress()}
          bgcolor={Color.primary}
        />
      </View>
    </View>
  );
};

export default Add;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containers: {
    padding: 20,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black,
  },
  input: {
    borderWidth: 1,
    borderColor: Color.blacklow,
    borderRadius: 8,
    fontFamily: FontText.light,
    padding: 10,
    marginTop: 3,
    textAlignVertical: 'top',
    backgroundColor: Color.white,
    paddingTop: 10,
    height: 328,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 120 : 120,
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
  overView: {
    fontFamily: FontText.medium,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  today: {
    fontFamily: FontText.light,
    fontSize: 10,
    fontWeight: '400',
    lineHeight: 20,
    color: Color.black,
  },
  collapseImg: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
});
