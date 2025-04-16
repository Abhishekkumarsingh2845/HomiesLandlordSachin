import {
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Color } from '../utils/colors';
import { Img } from '../utils/ImagePath';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import { Document } from 'react-native-render-html';

const UserCard = ({ userData }: { userData: any[] }) => {
  console.log("userData", userData);

  const insets = useSafeAreaInsets();
  const [userList, setUserList] = useState(userData || []);
  const navigation = useNavigation();

  useEffect(() => {
    if (userData) {
      setUserList(userData);
    }
  }, [userData]);
  console.log('User Data:', userData);
  const handleCardPress = (item: any) => {
    console.log('User Documents:', item.documents);

    navigation.navigate('HomeNavigator', {
      screen: 'UserDetails',
      params: {
        userId: item._id,
        name: item.name || 'No Name',
        email: item.email || 'No Email',
        phone: item.phone || 'No Phone',
        profileImage: typeof item.profileImage === 'string' ? item.profileImage : 'https://via.placeholder.com/150',
        documents: item.documents || [], // Ensure it's always an array

      },
    });
  };

  const renderItem = ({ item }: { item: any }) => {
    console.log("inside renderitem", JSON.stringify(item));

    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => handleCardPress(item)}>
        <View style={{ columnGap: 10 }}>
          <View style={{ flexDirection: 'row', paddingHorizontal: 10 }}>
            <Image
              source={
                item?.profileImage && item?.profileImage !== ''
                  ? { uri: item.profileImage }
                  : Img.image
              }
              style={styles.img}
            />

            <View>
              <View
                style={{ marginLeft: 15, flexDirection: 'row', width: '88%' }}>
                <Text style={styles.name}>{item.name || 'No Name'}</Text>

                <View
                  style={{
                    marginLeft: 'auto',
                    marginRight: 8,
                    position: 'relative',
                  }}>
                  <TouchableOpacity style={{ marginLeft: 'auto' }}>
                    {/* <Image source={Img.dot} style={styles.image} /> */}
                  </TouchableOpacity>
                  {/* {(selectedItemId === item?.id && showOptions) &&
                    <View style={styles.optionsMenu}>
                      <View style={styles.checkboxContainer}>
                        <CustomCheckbox
                          isChecked={selectedOption === 'Delete'}
                          onToggle={() => handleMenuOption('Delete')}
                          label="Delete"
                        />
                        <CustomCheckbox
                          isChecked={selectedOption === 'Edit'}
                          onToggle={() => handleMenuOption('Edit')}
                          label="Edit"
                        />
                      </View>
                    </View>} */}
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '80%',
                  justifyContent: 'space-between',
                  marginVertical: 3,
                  marginLeft: 15,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '50%',
                  }}>
                  <Image
                    source={Img.call}
                    style={[styles.callImg, { tintColor: Color.black }]}
                  />
                  <Text
                    style={[
                      styles.phone,
                      { marginStart: 5 },
                      { justifyContent: 'center' },
                    ]}>
                    {item?.phone}
                  </Text>
                </View>
                {item?.email && <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '50%',
                  }}>
                  <Image
                    source={Img.email}
                    style={[styles.callImg, { tintColor: Color.black }]}
                  />{' '}
                  <Text style={[styles.phone, { marginStart: 5 }]}>
                    {item?.email}
                  </Text>
                </View>}
              </View>

              {/* <View>
                <Image 
                source={{uri:item?.userDetails?.profileImage}}
                />
              </View> */}

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '80%',
                  justifyContent: 'space-between',
                  marginVertical: 3,
                  marginLeft: 15,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '50%',
                  }}>
                  <Image
                    source={Img.hotel}
                    style={[styles.hotel, { tintColor: Color.black }]}
                  />
                  <Text
                    style={[
                      styles.phone,
                      { marginStart: 5 },
                      { justifyContent: 'center' },
                    ]}>
                    {item?.email}
                  </Text>
                  <Text style={styles.phone}>{userData.property.name}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="transparent"
        barStyle="light-content"
        translucent
      />
      {userData?.users && userData.users.length > 0 ? (
        <FlatList
          data={userData.users}
          renderItem={renderItem}
          keyExtractor={item => item._id.toString()}
        />
      ) : (
        <View style={{ paddingHorizontal: 20 }}>
          <Text style={styles.email}>No Users Found</Text>
        </View>

      )}
    </View>
  );
};

export default UserCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    borderRadius: 10,
  },
  itemContainer: {
    width: '95%',
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    marginBlock: 5,
    backgroundColor: '#FFFFFF', // Removed Color.white

    paddingVertical: 20,
    boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)',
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
  person: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  hotel: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  },
  phone: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: FontText.light,
    lineHeight: 12,
    color: '#737373',
  },
  hotelImg: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
  },
  hotelText: {
    fontSize: 10,
    fontWeight: '500',
    fontFamily: FontText.medium,
    // lineHeight: 12,
    color: Color.plctxtinpt,
  },
  callImgs: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  optionsMenu: {
    zIndex: 1,
    position: 'absolute',
    left: -100,
    top: 15,
    backgroundColor: Color.white,
    borderRadius: 10,
    paddingHorizontal: 20,
    // padding: 20,
    width: 130,
    elevation: 2,
  },
  checkboxContainer: {
    marginVertical: 10,
  },
  checkboxContainerr: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: Color.btnclr,
  },
  innerCheckbox: {
    width: 12,
    height: 12,
    borderRadius: 3,
    backgroundColor: Color.white,
  },
  checkboxText: {
    fontSize: 14,
    marginLeft: 10,
    fontFamily: FontText.light,
    color: Color.clr73,
    letterSpacing: 0.1,
    fontWeight: '500',
  },
  email: {
    fontSize: 14,
    fontFamily: FontText.light,
    fontWeight: '400',
    color: '#7D7D7D',
    lineHeight: 18,
  },
});
