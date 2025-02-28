import {
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { Color } from '../utils/colors';
import { Img } from '../utils/ImagePath';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { propertySubLanlord, propertySublanlorddelete } from '../redux/CreateProperty.slice';
import { AppDispatch } from '../redux/store';
import Toast from 'react-native-toast-message';

const SubCard = ({ getSubLandLord, propertyDetail }) => {
  const insets = useSafeAreaInsets();
  // console.log("getSubLandLord", getSubLandLord);

  const getpropertySublanlord = async () => {
    const res = await dispatch(propertySubLanlord({
      propertyId: propertyDetail?._id,
    }

    )).unwrap();
    console.log("inside getpropertySublanlord", res);
  };

  const navigation = useNavigation();
  const dispatch = useDispatch<AppDispatch>();

  const deleteSublanlord = async (id) => {
    const response = await dispatch(propertySublanlorddelete({
      subLandLordId: id
    })).unwrap();
    console.log("respomseeee", response);
    if (response?.status === 200) {
      Toast.show({
        type: 'success',
        text1: response?.message
      });
      getpropertySublanlord();
    }
    else {
      Toast.show({
        type: 'error',
        text1: 'Something went wrong',
        text2: 'Please try again!'
      });
      return;
    }
  }

  // return (
  //   <View style={styles.container}>
  //     <StatusBar
  //       backgroundColor={'transparent'}
  //       barStyle={'light-content'}
  //       translucent={true}
  //     />
  //     <TouchableOpacity
  //       style={styles.itemContainer}
  //     // onPress={() =>
  //     //   navigation.navigate('', { user: item })
  //     // }
  //     >
  //       <View>
  //         <View style={{ flexDirection: 'row', paddingHorizontal: 10 }}>
  //           <View style={{ justifyContent: "center" }}>
  //             <Image source={getSubLandLord?.img || Img.leadUser} style={styles.img} />
  //           </View>

  //           <View style={{ paddingTop: 10 }}>
  //             <View
  //               style={{ marginLeft: 15, flexDirection: 'row', width: '88%' }}>
  //               {/* <Text style={styles.name}>{getSubLandLord?.data[0]?.name}</Text> */}
  //               <View style={{ marginLeft: 'auto' }}>
  //               </View>
  //             </View>

  //             <View
  //               style={{
  //                 flexDirection: 'row',
  //                 alignItems: 'center',
  //                 width: '80%',
  //                 justifyContent: 'space-between',
  //                 marginVertical: 3,
  //                 marginLeft: 10,
  //               }}>
  //               <View style={{ flexDirection: 'row', alignItems: 'center' }}>
  //                 <Image
  //                   source={Img.call}
  //                   style={[styles.callImg, { tintColor: Color.black }]}
  //                 />
  //                 {/* <Text style={styles.phone}>{getSubLandLord?.data[0]?.phone}</Text> */}
  //               </View>

  //             </View>

  //             <View
  //               style={{
  //                 flexDirection: 'row',
  //                 alignItems: 'center',
  //                 width: '80%',
  //                 justifyContent: 'space-between',
  //                 marginLeft: 10
  //               }}>
  //               <View
  //                 style={{
  //                   flexDirection: 'row',
  //                   alignItems: 'center',
  //                 }}>
  //                 <Image
  //                   source={Img.email}
  //                   style={[styles.callImg, { tintColor: Color.black }]}
  //                 />
  //                 <Text
  //                   style={[
  //                     styles.phone,
  //                     { justifyContent: 'center' },
  //                   ]}>
  //                   {/* {getSubLandLord?.data[0]?.email} */}
  //                 </Text>
  //               </View>

  //             </View>

  //           </View>
  //         </View>
  //       </View>
  //     </TouchableOpacity>
  //   </View>
  // );
  return (
    <FlatList
      data={getSubLandLord} // Pass the getSubLandLord array to map over
      keyExtractor={(item) => item._id} // Use _id as a unique key for each item
      renderItem={({ item }) => {
        const subLandLordDetails = item.SublanlordDetails; // Get the subLandlordDetails object
        console.log("inside render", item);

        return (
          <View
            style={styles.itemContainer}
          // Uncomment and modify the navigation if you want to navigate to another screen
          // onPress={() => navigation.navigate('SomeScreen', { user: item })}
          >

            <View>

              <View style={{ flexDirection: 'row', paddingHorizontal: 10 }}>
                <View style={{ justifyContent: "center" }}>
                  {/* Display the profile image, or a default image if none exists */}
                  <Image
                    source={subLandLordDetails.profileImage ? { uri: subLandLordDetails.profileImage } : Img.leadUser}
                    style={styles.img}
                  />
                </View>

                <View style={{ paddingTop: 10 }}>
                  <View
                    style={{ marginLeft: 15, flexDirection: 'row', width: '88%' }}
                  >
                    <Text style={styles.name}>{subLandLordDetails.name}</Text> {/* Display the name */}

                    <TouchableOpacity style={{ marginLeft: "auto", marginRight: 10, alignItems: "center" }}
                      onPress={() => deleteSublanlord(item?.subLandLordId)}
                    >
                      <Image
                        source={Img.deleteImg}
                        style={styles.collapseImg}
                      />

                      {/* You can add additional buttons or information here if necessary */}
                    </TouchableOpacity>
                  </View>

                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: '80%',
                      justifyContent: 'space-between',
                      marginVertical: 3,
                      marginLeft: 10,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Image
                        source={Img.call} // Assuming Img.call is the phone icon
                        style={[styles.callImg, { tintColor: Color.black }]}
                      />
                      <Text style={styles.phone}>{subLandLordDetails.phone}</Text> {/* Display the phone */}
                    </View>
                  </View>


                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: '80%',
                      justifyContent: 'space-between',
                      marginLeft: 10
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Image
                        source={Img.email} // Assuming Img.email is the email icon
                        style={[styles.callImg, { tintColor: Color.black }]}
                      />
                      <Text style={[styles.phone, { justifyContent: 'center' }]}>
                        {subLandLordDetails.email} {/* Display the email */}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        );
      }}
    />
  );

}

export default SubCard;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    // flex: 1,
    height: Platform.OS === 'android' ? 85 : 105,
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
    resizeMode: 'cover',
    borderRadius: 10
  },
  itemContainer: {
    // alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    backgroundColor: Color.white,
    paddingVertical: 5,
    boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)',
    marginTop: 20,
    width: '100%'
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black,
  },
  image: {
    width: 16,
    height: 15,
    resizeMode: 'contain',
    tintColor: '#101010',
  },
  callImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  callImgs: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  phone: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: FontText.light,
    lineHeight: 12,
    color: '#737373',
  },

  emailImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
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
  row: {
    flexDirection: 'row',
    alignItems: 'center', // Centers items vertically
  },
  containers: {
    flex: 1,
    marginStart: 20,
  },
  text: {
    fontSize: 16,
    color: 'green',
    marginTop: 10, // Add some spacing before the circle
    marginStart: 4,
    alignItems: 'center', // Centers items vertically
  },
  greenCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    flexDirection: 'row',
    backgroundColor: 'green',
    marginTop: 10, // Add some spacing before the circle
  },
  hotel: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  },
  person: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  collapseImg: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    tintColor: '000000',
  },
});
