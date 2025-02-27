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
import { useNavigation, useRoute } from '@react-navigation/native';
import PrimaryBtn from '../../components/PrimaryBtn';
import { updateUserLeaveRequest } from '../../redux/property.slice/networks';

const Rejection = ({ route }) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { leaveId } = route.params;

  // State to hold rejection reason
  const [reason, setReason] = useState('');

  console.log('LeaveRejection:', leaveId);

  const handleAccept = async () => {
    try {
      const response = await updateUserLeaveRequest(leaveId, 'approved');

      if (response.status === 200) {
        console.log('Leave request approved successfully.');
      } else {
        console.log('Error in accepting leave request');
      }
    } catch (error) {
      console.error('Error while accepting leave request:', error);
    }
  };

  // Handle Rejection Function
  const handleReject = async () => {
    if (!reason.trim()) {
      alert('Please enter a reason for rejection.');
      return;
    }
  
    try {
      const response = await updateUserLeaveRequest(leaveId, 'rejected', reason);
  
      if (response.status === 200) {
        console.log('Leave request rejected successfully.');
        navigation.goBack(); // Navigate back after rejection
      } else {
        console.log('Error in rejecting leave request');
      }
    } catch (error) {
      console.error('Error while rejecting leave request:', error);
    }
  };
  

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={'transparent'} barStyle={'light-content'} translucent={true} />
      <LinearGradient colors={['#010101', '#484848']} style={styles.linearGradient}>
        <View style={[styles.header, { paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40 }]}>
          <TouchableOpacity style={{ marginHorizontal: 15 }} onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Rejection</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.containers}>
        <Text style={styles.name}>Reason for Rejection</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter reason for rejecting the leave request..."
          numberOfLines={7}
          multiline={true}
          value={reason}
          onChangeText={setReason}
        />
      </View>

      <View style={{ position: 'absolute', bottom: 30, width: '100%', alignItems: 'center' }}>
        <PrimaryBtn txt="Send" clr={Color.white} bgcolor={Color.primary} onPress={handleReject} />
      </View>
    </View>
  );
};

export default Rejection;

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
    height: 120,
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
});
