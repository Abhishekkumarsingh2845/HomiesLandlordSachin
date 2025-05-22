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
import React, {useEffect, useState} from 'react';
import {Color} from '../utils/colors';
import {Img} from '../utils/ImagePath';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FontText} from '../utils/CustomFont';
import {useNavigation} from '@react-navigation/native';
import {
  getMyPropertyLeaveRequest,
  propertyLeaveRequest,
} from '../redux/property.slice/networks';
import {Background} from '@react-navigation/elements';

interface CustomCheckboxProps {
  isChecked: boolean;
  onToggle: () => void;
  label: string;
}

const CustomCheckbox = ({isChecked, onToggle, label}: CustomCheckboxProps) => {
  return (
    <TouchableOpacity style={styles.checkboxContainerr} onPress={onToggle}>
      <View style={[styles.checkbox, isChecked && styles.checked]}>
        {isChecked && (
          <Image source={Img.check} style={{width: 12, height: 12}} />
        )}
      </View>
      <Text style={styles.checkboxText}>{label}</Text>
    </TouchableOpacity>
  );
};

const RentedCard = ({searchQuery}: {searchQuery: string}) => {
  const insets = useSafeAreaInsets();
  const [leadRequests, setLeadRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchLeadRequests = async () => {
      try {
        const response = await getMyPropertyLeaveRequest('rented', searchQuery);
        // console.log("--------->",JSON.stringify(response?.response?.[0]?.data));
        setLeadRequests(response?.response?.[0]?.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch lead requests');
        setLoading(false);
      }
    };

    fetchLeadRequests();
  }, [searchQuery]);
  interface CustomCheckboxProps {
    isChecked: boolean;
    onToggle: () => void;
    label: string;
  }

  const handleMenuOption = (option: string) => {
    setSelectedOption(option);
    setShowOptions(false);
    // switch (option) {
    //   case 'Delete':
    //     setIsModalVisible(!isModalVisible);
    //     break;
    //   case 'Edit':
    //     navigation.navigate('PropertyNavigator', { screen: 'EditProperty' });
    //     break;
    //   case 'Property Full':
    //     navigation.navigate('PropertyNavigator', { screen: 'PropertyDetail' });
    //     break;
    //   default:
    //     break;
    // }
  };
  const rendetItem = (item: any) => {
    const user = item.userDetails;
    const status = item.status;
    const leaveId = item?._id;
    console.log("jehnbdebndjedne",user?.userDetails?.profileImage)
    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() =>
          navigation.navigate('PropertyRentedbyUser', {
            leaveId: leaveId,
          })
        }>
        {' '}
        <View>
          <View style={{flexDirection: 'row', paddingHorizontal: 10}}>
            {/* <Image source={item?.img} style={styles.img} /> */}
            <Image
              source={
                user?.profileImage
                  ? {uri: user.profileImage}
                  : Img.dummyProfile
              }
              style={styles.img}
            />
            

            <View>
              <View
                style={{marginLeft: 15, flexDirection: 'row', width: '88%'}}>
                <Text style={styles.name}>{user?.name}</Text>
                <View
                  style={{
                    marginLeft: 'auto',
                    marginRight: 8,
                    position: 'relative',
                  }}>
                  <TouchableOpacity
                    style={{marginLeft: 'auto'}}
                    onPress={() => {
                      setSelectedItemId(item.id);
                      setShowOptions(!showOptions);
                    }}>
                    {/* <Image source={Img.dot} style={styles.image} /> */}
                  </TouchableOpacity>
                  {/* {selectedItemId === item?.id && showOptions && (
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
                    </View>
                  )} */}
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '80%',
                  justifyContent: 'space-between',
                  marginVertical: 3,
                  marginLeft: 10,
                }}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Image
                    source={Img.call}
                    style={[styles.callImg, {tintColor: Color.black}]}
                  />
                  <Text style={styles.phone}>{user?.phone}</Text>
                </View>
                <View style={{}}>
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Image
                      source={Img.email}
                      style={[styles.callImg, {tintColor: Color.black}]}
                    />
                    <Text style={styles.phone}>{user?.email}</Text>
                  </View>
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
                    source={Img.hotel}
                    style={[styles.hotel, {tintColor: Color.black}]}
                  />
                  <Text
                    style={[
                      styles.phone,
                      {marginStart: 5},
                      {justifyContent: 'center'},
                    ]}>
                    {item?.propertyDetails?.property_name}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '50%',
                  }}>
                  <Image source={Img.type} style={styles.person} />
                  <Text style={[styles.phone, {marginStart: 5}]}>
                    {item?.propertyDetails?.property_id}
                  </Text>
                </View>
              </View>
              <View style={styles.containers}>
                <View style={styles.row}>
                  <View
                    style={[
                      styles.greenCircle,
                      {
                        backgroundColor:
                          status === 'rejected' ? 'red' : 'green',
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.text,
                      {color: status == 'rejected' ? 'red' : 'green'},
                    ]}>
                    {status}
                  </Text>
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
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      <FlatList
        contentContainerStyle={{marginHorizontal: 20, marginTop: 20}}
        showsVerticalScrollIndicator={false}
        data={leadRequests}
        renderItem={({item}) => rendetItem(item)}
        keyExtractor={item => item.id?.toString()}
        ListEmptyComponent={
          <>
            <Text>No Data Found</Text>
          </>
        }
        ItemSeparatorComponent={() => (
          <View
            style={{
              paddingVertical: 13,
            }}
          />
        )}
      />
    </View>
  );
};

export default RentedCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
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
    resizeMode: 'contain',
  },
  itemContainer: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    backgroundColor: Color.white,
    paddingVertical: 5,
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
});
