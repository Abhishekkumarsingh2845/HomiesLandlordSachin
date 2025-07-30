import {
  ActivityIndicator,
  Alert,
  BackHandler,
  FlatList,
  Image,
  ImageBackground,
  Modal,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Color } from '../../utils/colors';
import { Img } from '../../utils/ImagePath';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Card from '../../components/Card';
import { FontText } from '../../utils/CustomFont';
import MonthlySummary from '../../components/MonthlySummary';
import PaymentSummary from '../../components/PaymentSummary';
import BillBoard from '../../components/BillBoard';
import {
  DrawerActions,
  useFocusEffect,
  useNavigation,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';
import Header from '../../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import Store, { AppDispatch, RootState } from '../../redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getProfile } from '../../redux/profile.slice';
import { getlogout, notificationList } from '../../redux/static.slice';
import { clearToken } from '../../redux/user.slice';
import Toast from 'react-native-toast-message';
import { Dropdown } from 'react-native-element-dropdown';
import { getDashBoardDetailsLandLord } from '../../redux/profile.slice/networks';
import CustomDropdown from '../../components/CustomDropDown';
import { setPropertyList } from '../../redux/food.slice';
import { getPropertyList } from '../../redux/property.slice/networks';
import { getLandLordProfile } from '../../redux/static.slice/networks';

const Home = ({ route }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const isFromlogOut = route?.params?.isFromlogOut ?? false;
  const dispatch = useDispatch<AppDispatch>();
  const userTemp = useSelector((state: RootState) => state.profile.userProfile);
  const navigation = useNavigation();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isFromlogOut) {
      setModalVisible(true);
    }
  }, [isFromlogOut]);

  const handleCloseModal = () => {
    setModalVisible(false);
    navigation.setParams({ isFromlogOut: false });
  };

  const [notification, setNotifications] = useState([]);

  useEffect(() => {
    landLordNotificationdetail();
  }, [])

  const landLordNotificationdetail = async () => {
    const response = await dispatch(notificationList({
      userType: 'landlord'
    })).unwrap();
    setNotifications(response?.response?.data[0]?.data)
  }
  const landLordId = useSelector((state: RootState) => state.user.userId);


  const timeFrameMapping: { [key: string]: string } = {
    '1': 'Today',
    '2': 'Week',
    '3': 'Month',
    '4': 'Year',
  };

  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  const timeFrameData = [
    { label: 'Today', value: '1' },
    { label: 'Week', value: '2' },
    { label: 'Month', value: '3' },
    { label: 'Year', value: '4' },
  ];

  const activeTabName = useNavigationState(
    state => state.routes[state.index].name,
  );
  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        if (activeTabName === 'Home') {
          Alert.alert('Confirm Exit', 'Do you really want to exit?', [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {
              text: 'Yes',
              onPress: () => BackHandler.exitApp(),
            },
          ]);
          return true;
        } else {
          navigation.navigate('Home');
          return true;
        }
      };
      BackHandler.addEventListener('hardwareBackPress', handleBackPress);
      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
      };
    }, [navigation, activeTabName]),
  );

  const handleMenuPress = () => {
    if (navigation.openDrawer) {
      navigation.openDrawer();
    } else {
      console.log('openDrawer is not available');
    }
  };

  const handleLogout = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'AuthNavigator', params: { screen: 'Login' } }],
    });
  };

  useEffect(() => {
    fetchDashboardDetails(value);
  }, [value]);

  const fetchDashboardDetails = async (selectedValue: string) => {
    setLoading(true);
    try {
      const selectedTimeFrame = timeFrameMapping[selectedValue]; // Convert "1" → "Today"
      const response = await getDashBoardDetailsLandLord(selectedTimeFrame);

      if (response?.status && response?.response?.data) {
        // Transform API data into a list format with a constant icon
        const formattedData = Object.keys(response.response.data).map(key => ({
          id: key,
          number: response.response.data[key], // Keep 0 values
          desc: key.replace(/([A-Z])/g, ' $1').trim(), // Format key name
          img: require('../../assets/images/collection.png'), // Same icon for all
        }));
        console.log("inside formattedData", JSON.stringify(formattedData));

        setDashboardData(formattedData);
      } else {
        console.error('Error fetching dashboard data:', response?.message);
      }
    } catch (error) {
      console.error('API Error:', error);
    } finally {
      setLoading(false);
    }
  };
  const fetchProfileData = async () => {
    if (!landLordId) {
      setError('User ID is not available');
      return;
    }

    try {

      const result = await getLandLordProfile({ landLordId });
      if (result.status && result.response?.data) {
      } else {
        setError(result.message || 'Failed to fetch profile data');
      }
    } catch (err) {
      setError('Failed to fetch profile data');
      console.error('Error in fetchProfileData:', err);
    }
  };
  useEffect(() => {
    fetchProfileData();
  }, [landLordId]);

  const logout = async () => {
    try {
      const response = await dispatch(getlogout()).unwrap();
      // console.log('response in 112', JSON.stringify(response));
      navigation.dispatch(DrawerActions.closeDrawer());
      if (response?.status) {
        Toast.show({
          type: 'success',
          text1: response?.message,
        });
        dispatch(clearToken());
        navigation.reset({
          index: 0,
          routes: [{ name: 'AuthNavigator', params: { screen: 'Login' } }],
        });
      }
    } catch (err) {
      console.log('Error logging out:', err);
    }
  };

  const flattenDashboardData = (rawData) => {
    const flatData = [];
    const { data1, data2 } = rawData?.number || {};

    const iconMap = {
      totalComplaints: require('../../assets/images/chatt.png'),
      totalDisputes: require('../../assets/images/disputes.png'),
      totalLeaveReq: require('../../assets/images/leaveReq.png'),
      totalVisitReq: require('../../assets/images/visitReq.png'),
      totalCollection: require('../../assets/images/collection.png'),
    };

    const processSection = (dataSection) => {
      return Object.entries(dataSection || {}).map(([key, value]) => ({
        id: key,
        number: value,
        desc: key.replace(/([A-Z])/g, ' $1').trim(),
        icon: iconMap[key] || null,
      }));
    };

    flatData.push(...processSection(data1));
    flatData.push(...processSection(data2));

    return flatData;
  };

  const flatDashboardData = dashboardData
    ? dashboardData.flatMap((item) => flattenDashboardData(item))
    : []



  // const renderItem = (item: any) => {
  //   console.log("inside item", JSON.stringify(item));

  //   return (
  //     <>
  //       <View style={styles.subContent}>
  //         <View style={{ padding: 10 }}>
  //           <Text style={styles.numbert}>{item?.data1?.totalComplaints}</Text>
  //         </View>
  //         <View
  //           style={{
  //             flexDirection: 'row',
  //             alignItems: 'center',
  //             justifyContent: 'space-between',
  //             paddingHorizontal: 10,
  //           }}>
  //           <Text
  //             style={[
  //               styles.desc,
  //               { width: '78%' },
  //             ]}>
  //             {item?.desc}
  //           </Text>
  // {item?.desc === "total Complaints" && <Image source={require('../../assets/images/chatt.png')} style={styles.image} />}
  // {item?.desc === "total Disputes" && <Image source={require('../../assets/images/disputes.png')} style={styles.image} />}
  // {item?.desc === "total Visit Req" && <Image source={require('../../assets/images/visitReq.png')} style={styles.visitImage} />}
  //           {/* {item?.desc === "total Leave Req" && <Image source={require('../../assets/images/leaveReq.png')} style={styles.visitImage} />} */}
  //         </View>
  //       </View>
  //     </>

  //   );
  // };

  const renderItem = (item: { item: any }) => {
    console.log("inside item", JSON.stringify(item));
    if (item?.desc === "total Collection" || item?.desc === "total Visit Req") {
    return null; 
  }
    return (
      <>
        <View style={styles.subContent}>
          <View style={{ padding: 10 }}>
            <Text style={styles.numbert}>{item?.number}</Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 10,
            }}>
            <Text style={[styles.desc, { width: '78%' }]}>
              {item?.desc}
            </Text>
            {item?.desc === "total Complaints" && <Image source={require('../../assets/images/chatt.png')} style={styles.image} />}
            {item?.desc === "total Disputes" && <Image source={require('../../assets/images/disputes.png')} style={styles.image} />}
            {item?.desc === "total Leave Req" && <Image source={require('../../assets/images/visitReq.png')} style={styles.visitImage} />}
          </View>
        </View>
      </>

    );
  };



  useEffect(() => {
    const fetchPropertyList = async () => {
      try {
        const response = await getPropertyList();
        if (response?.response) {
          // let tempProperty = response?.response?.map((item: any) => {
          //   return {
          //     propertyID: item?._id,
          //     propertyName: item?.property_name,
          //   };
          // });
          let tempProperty = response?.response?.map((item: any) => {
            const words = item?.property_name?.trim().split(' ') || [];
            const truncatedName = words.length > 2 ? `${words[0]} ${words[1]}...` : item?.property_name;

            return {
              propertyID: item?._id,
              propertyName: truncatedName,
            };
          });

          dispatch(setPropertyList(tempProperty));
        } else {
          setError('Invalid response structure');
        }
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch lead requests');
        setLoading(false);
      }
    };
    fetchPropertyList();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'#3B3B3B'}
        barStyle={'dark-content'}
        translucent={true}
      />
      <View style={{ marginTop:  Platform.OS === 'android' ?  20 : 0}} />
      <Header />
      <ScrollView
        contentContainerStyle={{
          paddingTop: 20,
        }}>
        <Card />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: '90%',
            alignSelf: 'center',
            marginTop: 30,
            marginBottom: 10,
          }}>
          <View>
            <Text style={styles.overView}>Overview</Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: 'auto',
            }}>
            <CustomDropdown
              data={timeFrameData}
              value={value}
              onChange={setValue}
              placeholder="Today"
            />
            {/* <Dropdown
              style={[styles.dropdown, { borderRadius: 100 }, { height: 50 }]}
              data={timeFrameData}
              search={false}
              labelField="label"
              valueField="value"
              placeholder="Today"
              value={value}
              placeholderStyle={{ color: '#0094FD', padding: 10 }}
              onChange={item => setValue(item.value)}
              iconStyle={{ width: 24, height: 24, tintColor: '#0094FD' }} // Change icon size & color
            /> */}
          </View>
        </View>
        <View>

          <FlatList
            contentContainerStyle={{ marginHorizontal: 15 }}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={flatDashboardData ?? []}
            renderItem={({ item }) => renderItem(item)}
            keyExtractor={item => item.id.toString()}
            ItemSeparatorComponent={() => (
              <View style={{ paddingHorizontal: 5 }} />
            )}
            ListFooterComponent={() => <View style={{ marginHorizontal: 20 }} />}
            ListEmptyComponent={() =>
              loading ? (
                <ActivityIndicator size="large" color="blue" />
              ) : (
                <Text>No data found</Text>
              )
            }
            refreshControl={
              <RefreshControl
                refreshing={loading}
                onRefresh={() => fetchDashboardDetails(value)}
                colors={[Color.primary]}
                tintColor={Color.primary}
              />
            }
          />
        </View>

        <MonthlySummary />
        {/* <View style={{ marginHorizontal: 18, marginTop: 25, marginBottom: 15 }}>
          <Text style={styles.overView}>Payment summary</Text>
        </View> */}
        {/* <PaymentSummary /> */}
        <View style={{ marginHorizontal: 18, marginTop: 25, marginBottom: 15 }}>
          <Text style={styles.overView}>Bill Board</Text>
        </View>
        <BillBoard notification={notification} />
      </ScrollView>

      {isFromlogOut === true && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
          }}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>
                Are you sure you want to Logout ?
              </Text>
              <View style={styles.btnContainer}>
                <TouchableOpacity style={styles.yesContainer} onPress={logout}>
                  <Text style={styles.yes}>Yes</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.noContainer}
                  onPress={handleCloseModal}>
                  <Text style={[styles.yes, { color: Color.primary }]}>No</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  bgImage: {
    width: '100%',
    height: 151,
    alignSelf: 'center',
  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  splash: {
    width: 75.77,
    height: 24.37,
    resizeMode: 'contain',
  },
  linearGradient: {
    // flex: 1,
    height: 110,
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
  subContent: {
    backgroundColor: '#FFCF9D1A',
    borderColor: '#FF945780',
    borderWidth: 1,
    borderRadius: 8,
    width: 144,
    height: 94,
  },
  numbert: {
    fontFamily: FontText.medium,
    fontSize: 20,
    fontWeight: '500',
    color: '#0094FD',
  },
  desc: {
    fontFamily: FontText.regular,
    fontSize: 12,
    fontWeight: 400,
    color: '#000',
    lineHeight: 18,
  },
  image: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  visitImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '400',
    color: '#101010',
    lineHeight: 18,
  },
  yes: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.white,
    lineHeight: 18,
  },
  yesContainer: {
    backgroundColor: Color.primary,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  noContainer: {
    backgroundColor: Color.white,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
    borderColor: Color.primary,
    borderWidth: 1,
    marginLeft: 15,
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImg: {
    width: 75.77,
    height: 24.37,
    resizeMode: 'contain',
  },
  dropdown: {
    width: 110,
    borderColor: 'gray',
    borderWidth: 0,
    borderRadius: 8,
    // paddingHorizontal: 20,
  },
  icon: {
    marginRight: 5,
    tintColor: 'blue',
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  mainContainer: {
    alignItems: 'center',
    marginRight: 10,
  },
  itemContainerStyle: {
    alignSelf: 'center',
  },
});
