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
import React from 'react';
import {Color} from '../../utils/colors';
import {Img} from '../../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FontText} from '../../utils/CustomFont';
import {useNavigation} from '@react-navigation/native';
import PrimaryBtn from '../../components/PrimaryBtn';
import HomeNavigator from '../../navigations/HomeNavigator';
import {useRoute} from '@react-navigation/native';
import {Linking} from 'react-native';

const UserDetails = () => {
  const {params} = useRoute();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const {userId, name, email, phone, profileImage, documents} = params || {};

  console.log('profileImgprofileImg', documents);
  console.log('Student Aadhar:', documents?.studentAadhar);
  const handleDocumentPress = () => {
    if (documents?.studentAadhar) {
      Linking.openURL(documents.studentAadhar);
    } else {
      console.log('No document found');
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
            style={{marginHorizontal: 15}}
            onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>User Details</Text>
          </View>
        </View>
      </LinearGradient>
      <View></View>
      <View style={styles.userDetail}>
        <Image source={{uri: profileImage}} style={styles.user} />
      </View>

      <View>
        <Text style={styles.Daniela}>{name || 'NA'}</Text>
      </View>
      <View style={styles.subContent}>
        <View>
          <Text style={styles.email}>{email || 'N/A'}</Text>
        </View>
        <View style={{paddingHorizontal: 8}}>
          <Image source={Img.circle} style={styles.circleImg} />
        </View>
        <View>
          <Text style={styles.email}>{phone || 'N/A'}</Text>
        </View>
      </View>
      {/* <View style={styles.borderView} /> */}
      {/* <View style={{marginHorizontal: 25, marginTop: 40, marginBottom: 8}}> */}
      {/* <Text style={styles.doc}>Documents</Text> */}
      {/* </View> */}

      <View style={{marginHorizontal: 25, marginTop: 40, marginBottom: 8}}>
        <Text style={styles.doc}>Documents</Text>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.touchableRow}
        onPress={handleDocumentPress}>
        <Text style={styles.rowText}>Document</Text>
        <View style={styles.iconContainer}>
          <Image source={Img.pass} style={styles.icon} />
          <Image source={Img.del} style={styles.icon} />
        </View>
      </TouchableOpacity>

      {/* <TouchableOpacity activeOpacity={0.8} style={styles.touchableRow}>
        <Text style={styles.rowText}>Document</Text>


        <View style={styles.iconContainer}>
          <Image source={Img.pass} style={styles.icon} />
          <Image source={Img.del} style={styles.icon} />
        </View>
      </TouchableOpacity> */}
    </View>
  );
};

export default UserDetails;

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
