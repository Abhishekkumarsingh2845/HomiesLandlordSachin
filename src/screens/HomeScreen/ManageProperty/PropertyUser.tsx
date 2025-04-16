import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Color } from '../../../utils/colors';
import { Img } from '../../../utils/ImagePath'; 
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../../../utils/CustomFont';
import { useNavigation, useRoute } from '@react-navigation/native';
// import HomeNavigator from '../../navigations/HomeNavigator';
import HomeNavigator from '../../../navigations/HomeNavigator';
import RequestCard from '../../../components/RequestCard';
import LeaveRequestCard from '../../../components/LeaveRequestCard';
import UserDetails from '../UserDetails';
import UserCard from '../../../components/UserCard';
import { getMyPropertyUsers } from '../../../redux/property.slice/networks';

const PropertyUser = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const propertyId = route?.params?.propertyId;
const ownerName = route?.params?.ownerName;
const ownerEmail = route?.params?.ownerEmail;
const ownerPhone = route?.params?.ownerPhone;
const profileImg = route?.params?.profileImg;



    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [viewOneData, setViewOneData] = useState(null);

console.log('Received Item:', propertyId,ownerEmail,ownerName,ownerPhone); // Debugging


useEffect(() => {
  if (propertyId) {
    console.log('Property ID:', propertyId);
    viewOneLeave();
  } else {
    setError('Property ID is missing');
  }
}, [propertyId]);


  const viewOneLeave = async () => {
    setLoading(true);

    try {
      const response = await getMyPropertyUsers(propertyId);
      const data = response.response; 
      console.log('property users-------->:',data);

      setViewOneData(data);
      setLoading(false);

    } catch (err) {
      setError('Error fetching property users');
      setLoading(false);
      console.log('Error fetching property users:', err);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      <LinearGradient colors={['#010101', '#484848']} style={styles.linearGradient}>
        <View style={[styles.header, { paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40 }]}>
          <TouchableOpacity style={{ marginHorizontal: 15 }}onPress={() => navigation.navigate('HomeNavigator', {
                    screen: 'UserManagement',
                })}
            >
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>User Details</Text>
          </View>
        </View>
      </LinearGradient>
       <View style={styles.userDetail}>
              {profileImg ? (
                <Image source={{ uri: profileImg }} style={styles.user} />
              ) : (
                <Image source={Img.userImage} style={styles.user} />
              )}
            </View>
      <View>
        <Text style={styles.Daniela}>{ownerName}</Text>
      </View>
      <View style={styles.subContent}>
        <View>
          <Text style={styles.email}>{ownerEmail}</Text>
        </View>
       {(ownerName && ownerEmail) && <View style={{ paddingHorizontal: 8 }}>
          <Image source={Img.circle} style={styles.circleImg} />
        </View>}
        <View>
          <Text style={styles.email}>{ownerPhone}</Text>
        </View>
      </View>
      <View style={styles.borderView} />
      <View style={{ marginHorizontal: 25, marginTop: 40, marginBottom: 8 }}>
        <Text style={styles.doc}>User Details</Text>
      </View>
      {/* <UserCard /> */}
      <UserCard userData={viewOneData} />

    </View>
  );
};

export default PropertyUser;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 160 : 180,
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
  user: {
    width: 141,
    height: 141,
    resizeMode: 'cover',
    borderRadius: 90,
    borderColor: Color.white,
    borderWidth: 6,
  },
  userDetail: {
    alignSelf: 'center',
    marginTop: -70,
  },
  Daniela: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '600',
    color: Color.black,
    textAlign: 'center',
    paddingVertical: 10,
  },
  email: {
    fontSize: 14,
    fontFamily: FontText.light,
    fontWeight: '400',
    color: '#7D7D7D',
    lineHeight: 18,
  },
  circleImg: {
    width: 4,
    height: 4,
    resizeMode: 'contain',
  },
  subContent: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  borderView: {
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
    marginHorizontal: 20,
    paddingTop: 25,
  },
  doc: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.black,
    lineHeight: 20,
  },
  // Style for Touchable Row
  touchableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#757575', // Set background color to #757575
    borderRadius: 8,
    marginHorizontal: 25,
    marginBottom: 15,
    borderColor: '#E0E0E0',
    borderWidth: 1,
  },
  rowText: {
    flex: 1,
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.white, // Change text color to white for better contrast
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 20, // Adjust size
    height: 20, // Adjust size
    marginLeft: 10, // Space between icons
    resizeMode: 'contain',
  },
});
