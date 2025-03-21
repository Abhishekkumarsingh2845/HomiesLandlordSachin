import {
  ActivityIndicator,
  Alert,
  BackHandler,
  FlatList,
  Image,
  ImageBackground,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {Color} from '../../utils/colors';
import {Img} from '../../utils/ImagePath';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Card from '../../components/Card';
import {FontText} from '../../utils/CustomFont';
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
import {useDispatch, useSelector} from 'react-redux';
import Store, {AppDispatch, RootState} from '../../redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getProfile} from '../../redux/profile.slice';
import {getlogout} from '../../redux/static.slice';
import {clearToken} from '../../redux/user.slice';
import Toast from 'react-native-toast-message';
import {Dropdown} from 'react-native-element-dropdown';
import {getDashBoardDetailsLandLord} from '../../redux/profile.slice/networks'; // Adjust path if needed

const Home = ({route}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const isFromlogOut = route?.params?.isFromlogOut ?? false;
  const dispatch = useDispatch<AppDispatch>();
  const userTemp = useSelector((state: RootState) => state.profile.userProfile);
  const navigation = useNavigation();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // React.useEffect(() => {
  //   console.log('insideeee');

  //   const unsubscribe = navigation.addListener('focus', () => {
  //     profile();
  //   });

  //   return unsubscribe;
  // }, [navigation]);

  // const profile = async () => {
  //   try {
  //     const res = await dispatch(getProfile()).unwrap();
  //     console.log('res fetching static content:', res);
  //   } catch (err) {
  //     console.log('Error fetching static content:', err);
  //   }
  // };

  useEffect(() => {
    if (isFromlogOut) {
      setModalVisible(true);
    }
  }, [isFromlogOut]);

  const handleCloseModal = () => {
    setModalVisible(false);
    navigation.setParams({isFromlogOut: false});
  };

  const data = [
    {
      id: 1,
      number: 8,
      desc: 'No. of Disputes',
      img: Img.msg,
    },
    {
      id: 2,
      number: 25,
      desc: 'No. of complaints',
      img: Img.comp,
    },
    {
      id: 3,
      number: '₹50',
      desc: 'No. of complaints',
      img: Img.msg,
    },
  ];
  const timeFrameMapping: {[key: string]: string} = {
    '1': 'Today',
    '2': 'Week',
    '3': 'Month',
    '4': 'Year',
  };

  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  const timeFrameData = [
    {label: 'Today', value: '1'},
    {label: 'Week', value: '2'},
    {label: 'Month', value: '3'},
    {label: 'Year', value: '4'},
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
      routes: [{name: 'AuthNavigator', params: {screen: 'Login'}}],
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

  // const logout = async () => {
  //   try {
  //     console.log('Logging out...');
  //    const response =  await dispatch(getlogout()).unwrap();
  //    console.log("response>>>",JSON.stringify(response));

  //     dispatch(clearToken());
  //     console.log('Resetting navigation...');

  //     navigation.dispatch(DrawerActions.closeDrawer());

  //     navigation.reset({
  //       index: 0,
  //       routes: [{name: 'AuthNavigator', params: {screen: 'Login'}}],
  //     });
  //   } catch (err) {
  //     console.log('Error logging out:', err);
  //   }
  // };

  const logout = async () => {
    try {
      console.log('Logging out...');
      const response = await dispatch(getlogout()).unwrap();
      console.log('response in 112', JSON.stringify(response));
      navigation.dispatch(DrawerActions.closeDrawer());
      if (response?.status) {
        Toast.show({
          type: 'success',
          text1: response?.message,
        });
        dispatch(clearToken());
        navigation.reset({
          index: 0,
          routes: [{name: 'AuthNavigator', params: {screen: 'Login'}}],
        });
      }
    } catch (err) {
      console.log('Error logging out:', err);
    }
  };
  const renderItem = (item: any) => {
    return (
      <View style={styles.subContent}>
        <View style={{padding: 10}}>
          <Text style={styles.numbert}>{item?.number}</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 10,
          }}>
          <Text
            style={[
              styles.desc,
              {width: Platform.OS === 'android' ? '85%' : '80%'},
            ]}>
            {item?.desc}
          </Text>
          <Image source={item?.img} style={styles.image} />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      {/* <LinearGradient colors={['#010101', '#484848']}
                style={styles.linearGradient}>
                <View style={[styles.header, {
                    paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top
                        + 40
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                        onPress={() => handleMenuPress()}>
                        <Image
                            source={Img.menu}
                            style={styles.menu}

                        />
                    </TouchableOpacity>
                    <View>
                        <Image
                            source={Img.splashscr}
                            style={styles.logoImg}
                        />
                    </View>
                    <View style={{ marginLeft: "auto" }}>

                        <TouchableOpacity
                            onPress={() => navigation.navigate('HomeNavigator', {
                                screen: 'Notification',
                            })}>
                            <Image
                                source={Img.bell}
                                style={styles.splash}
                            />        </TouchableOpacity>

                    </View>
                </View>


            </LinearGradient> */}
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
            {/* <Text style={[styles.today, { paddingHorizontal: 4 }]}>Today</Text> */}

            <Dropdown
              style={[styles.dropdown, {borderRadius: 100}, {height: 50}]}
              data={timeFrameData}
              search
              labelField="label"
              valueField="value"
              placeholder="Today"
              value={value}
              placeholderStyle={{color: '#0094FD', padding: 10}}
              onChange={item => setValue(item.value)}
              iconStyle={{ width: 24, height: 24, tintColor: '#0094FD' }} // Change icon size & color
            />
          </View>
        </View>
        <View>
          <FlatList
            contentContainerStyle={{marginHorizontal: 15}}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={dashboardData ?? []} // Ensure it never gets `undefined`
            renderItem={({item}) => renderItem(item)}
            keyExtractor={item => item.id.toString()}
            ItemSeparatorComponent={() => (
              <View style={{paddingHorizontal: 10}} />
            )}
            ListFooterComponent={() => <View style={{marginHorizontal: 20}} />}
            ListEmptyComponent={() =>
              loading ? (
                <ActivityIndicator size="large" color="blue" />
              ) : (
                <Text>No data found</Text>
              )
            }
          />
        </View>

        <MonthlySummary />
        <View style={{marginHorizontal: 18, marginTop: 25, marginBottom: 15}}>
          <Text style={styles.overView}>Payment summary</Text>
        </View>
        <PaymentSummary />
        <View style={{marginHorizontal: 18, marginTop: 25, marginBottom: 15}}>
          <Text style={styles.overView}>Bill Board</Text>
        </View>
        <BillBoard />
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
                Are you Sure Logout the Property
              </Text>
              <View style={styles.btnContainer}>
                <TouchableOpacity style={styles.yesContainer} onPress={logout}>
                  <Text style={styles.yes}>Yes</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.noContainer}
                  onPress={handleCloseModal}>
                  <Text style={[styles.yes, {color: Color.primary}]}>No</Text>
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
    fontWeight: '400',
    color: '#000',
    lineHeight: 18,
  },
  image: {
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
    paddingHorizontal: 20,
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
