import React, {useEffect, useRef, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {ActivityIndicator, StatusBar} from 'react-native'; // Import StatusBar
import {Color} from '../../utils/colors';
import {Platform} from 'react-native';
import {FontText} from '../../utils/CustomFont';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Img} from '../../utils/ImagePath';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';

import TabLayouts from '../../components/TabLayouts';
import {Dropdown} from 'react-native-element-dropdown';
import {deviceWidth} from '../../utils/utli';
import {foodData, IFoodItem} from '../../Interfaces/interface';
import {getPropertyFood} from '../../redux/food.slice/networks';
import {ScrollView, TextInput} from 'react-native-gesture-handler';
import RBSheet from 'react-native-raw-bottom-sheet';
import {getPropertyList} from '../../redux/property.slice/networks';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../redux/store';
import {setPropertyList, setSelectedProperty} from '../../redux/food.slice';
import FoodList from '../../components/FoodCard';
import {useNavigation} from '@react-navigation/native';
type DaysType = 'Mon' | 'Tues' | 'Wed' | 'Thur' | 'Fri' | 'Sat' | 'Sun';
const mealOptions: IFoodItem[] = [
  {label: 'Breakfast', startTime: '', endTime: '', foodItem: []},
  {label: 'Lunch', startTime: '', endTime: '', foodItem: []},
  {label: 'Snacks', startTime: '', endTime: '', foodItem: []},
  {label: 'Dinner', startTime: '', endTime: '', foodItem: []},
];
const days = ['Mon', 'Tues', 'Wed', 'Thur', 'Fri', 'Sat', 'Sun'];
const Food = () => {
  const bottomSheetRef = useRef(null);
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState('Complaints'); // Default to 'Complaints'
  const [selectedDay, setSelectedDay] = useState<DaysType>('Mon');
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [foodData, setFoodData] = useState<IFoodItem[]>(mealOptions); // Store food data
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [leadRequests, setLeadRequests] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const dispatch = useDispatch();

  const {selectedProperty, propertyListing} = useSelector(
    (state: RootState) => state.foodSlice,
  );

  const navigation = useNavigation();
  useEffect(() => {
    const fetchPropertyList = async () => {
      try {
        const response = await getPropertyList();
        if (response?.response) {
          console.log('inside response', JSON.stringify(response?.response));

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

  useEffect(() => {
    getPropertyList();
  });

  const userTemp = useSelector((state: RootState) => state.profile.userProfile);

  const fetchFoodData = async (propertyId: string, week: DaysType) => {
    const body: foodData = {propertyId, week};
    console.log('Full API Response:', body); // 👈 Log full response

    try {
      const response = await getPropertyFood(body);

      if (response.status) {
        console.log(
          'Response data inside response.response:',
          response.response,
        ); // 👈 See what you got exactly

        let tempData =
          response?.response?.length > 0
            ? mealOptions.map((item: any) => {
                let tempItem = response?.response?.find(
                  (ele: any) => ele.title == item.label,
                );

                return tempItem
                  ? {
                      _id: tempItem._id,
                      propertyId: tempItem.propertyId,
                      label: tempItem.title,
                      startTime: tempItem.startTime,
                      endTime: tempItem.endTime,
                      foodItem: tempItem.foodItems,
                    }
                  : item;
              })
            : mealOptions;
        setFoodData(tempData);
      } else {
        console.error('Failed to fetch food data');
        setFoodData(mealOptions);
      }
    } catch (error) {
      console.error('Error fetching food data:', error);
    }
  };

  useEffect(() => {
    if (selectedProperty?.propertyID && selectedDay) {
      fetchFoodData(selectedProperty?.propertyID, selectedDay);
    }
  }, [selectedProperty?.propertyID, selectedDay]);

  const renderLabel = () => {
    if (value || isFocus) {
      return (
        <Text style={[styles.label, isFocus && {color: 'blue'}]}>
          Dropdown label
        </Text>
      );
    }
    return null;
  };

  const handleSelectProperty = item => {
    setSelectedProperty(item);
    bottomSheetRef.current.close(); // Close Bottom Sheet on selection
  };
  const handleTabChange = (tab: string) => {
    setSelectedTab(tab);
  };

  const handleMenuPress = () => {
    if (navigation.openDrawer) {
      navigation.openDrawer();
    } else {
      console.log('openDrawer is not available');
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
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 10,
            },
          ]}>
          <TouchableOpacity
            style={{marginHorizontal: 15}}
            onPress={() => handleMenuPress()}>
            <Image source={Img.menu} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <View>
              <Text style={styles.headtext}>{userTemp?.data?.name}</Text>
              {/* <TouchableOpacity onPress={() => bottomSheetRef.current.open()}>
                <Text>
                  {leadRequests[0]?.property_name ?? 'No Name'} + " Add Meal"
                </Text>
              </TouchableOpacity> */}
              <TouchableOpacity
                style={styles.containerss}
                onPress={() => bottomSheetRef.current.open()}>
                <Icon name="map-marker" size={24} color="#F4B400" />

                <Text style={styles.text}>
                  {' '}
                  {selectedProperty?.propertyName ?? 'No Property Selected Yet'}
                </Text>

                <Icon name="chevron-down" size={20} color="#333" />
              </TouchableOpacity>
              {/* <Dropdown 
                style={[
                  styles.dropdown,
                  isFocus && {borderColor: 'blue'},
                  {height: 21},
                  {width: 155},
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={data}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? 'Royal PG5, Gurgaon' : '...'}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
                renderLeftIcon={() => (
                  <Image
                    source={Img.loc}
                    style={styles.loc}
                    resizeMode="contain"
                  />
                )} */}
            </View>
          </View>
          <View style={{marginLeft: 'auto'}}>
            <Image source={Img.bell} style={styles.splash} />
          </View>
        </View>
        <View></View>
      </LinearGradient>

      {/* <TabLayouts /> */}

      <View style={styles.containers}>
        <View style={styles.tabsBackground}>
          {days.map((day, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.tabs, selectedDay === day && styles.selectedTab]}
              onPress={() => setSelectedDay(day)}>
              <Text
                style={[
                  styles.tabTexts,
                  selectedDay === day && styles.selectedTabText,
                ]}>
                {day}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FoodList
        refetchFoodItem={fetchFoodData}
        foodData={foodData}
        day={selectedDay}
        propertyID={selectedProperty?.propertyID}
      />

      <RBSheet
        ref={bottomSheetRef}
        height={400}
        closeOnDragDown={true}
        customStyles={{
          container: styles.bottomSheet,
        }}>
        <Text
          style={{
            textAlign: 'center',
            fontSize: 20,
            fontFamily: FontText.medium,
          }}>
          Switch Property
        </Text>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sheetContent}>
          {/* 🔄 Show Loading State */}

          {loading ? (
            <ActivityIndicator size="large" color="#007bff" />
          ) : error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : (
            // leadRequests.map((option) => (
            //   <RadioButton
            //     key={option.id}
            //     label={option.label}
            //     selected={selectedOption === option.id}
            //     onPress={() => setSelectedOption(option.id)}
            //   />
            // ))
            <View>
              {propertyListing?.map((property, index) => (
                <TouchableOpacity
                  key={property.propertyID}
                  activeOpacity={1}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: 5,
                  }}
                  onPress={() =>
                    dispatch(
                      setSelectedProperty({
                        propertyID: property.propertyID,
                        propertyName: property.propertyName,
                      }),
                    )
                  } // Ensure selection updates on press
                >
                  <RadioButton
                    value={property.propertyID}
                    selected={
                      selectedProperty?.propertyID === property.propertyID
                    }
                    onPress={() => setSelectedId(property.propertyID)}
                  />
                  <View
                    style={{
                      backgroundColor: '#f8f9fa',
                      padding: 10,
                      borderRadius: 8,
                      elevation: 3,
                      shadowColor: '#000',
                      shadowOffset: {width: 0, height: 2},
                      shadowOpacity: 0.2,
                      shadowRadius: 4,
                      width: 321,
                      marginVertical: 5,
                    }}>
                    <View style={{flexDirection: 'column'}}>
                      <Text style={{fontSize: 16, fontWeight: 'bold'}}>
                        {property?.propertyName ?? 'No Name'}
                      </Text>
                      <Text style={{fontSize: 14, color: '#555'}}>
                        Property ID: {property.propertyID}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>
      </RBSheet>
    </View>
  );
};

const RadioButton = ({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      style={styles.radioContainer}
      onPress={onPress}>
      <View style={styles.radioCircle}>
        {selected && <View style={styles.radioCircle2}></View>}
      </View>
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  containerss: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 25,
    paddingVertical: 8,
    minWidth: deviceWidth * 0.5,
    paddingHorizontal: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  text: {
    flex: 1,
    fontSize: deviceWidth * (12 / 375),
    color: Color.black,
    fontFamily: FontText.medium,
    textTransform: 'capitalize',
  },
  arrows: {
    marginLeft: 8,
  },
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  leadTxt: {
    fontFamily: FontText.medium,
    fontSize: 12,
    fontWeight: '500',
    padding: 16,
    marginTop: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: 130,
  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  splashLogo: {
    width: 80,
    height: 40,
    resizeMode: 'contain',
  },
  bellIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  card: {
    backgroundColor: '#484848',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    width: 370,
    height: 128,
    alignSelf: 'center',
  },
  cardTitle: {
    color: '#fff',
    fontFamily: FontText.bold,
    fontSize: 16,

    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontFamily: FontText.regular,
    color: Color.white,
    fontSize: 12,
    marginVertical: 2,
  },
  amount: {
    fontFamily: FontText.medium,
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginVertical: 1,
  },
  splash: {
    width: 75.77,
    height: 24.37,
    resizeMode: 'contain',
  },
  admissionText: {
    fontFamily: FontText.regular,
    color: '#fff',
    fontSize: 12,
    marginVertical: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 8,
  },
  textContainer: {
    flex: 1,
  },
  buttonContainer: {
    alignSelf: 'center', // This will center the card horizontally
    justifyContent: 'center', // Centers the card vertically
  },
  payNowButton: {
    backgroundColor: '#257500',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  payNowText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  newCard: {
    backgroundColor: '#E7F9E2',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    width: 370,
    height: 96,
    justifyContent: 'center',
  },

  newCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  iconImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginRight: 16,
  },
  newCardTextContainer: {},
  bottomSheet: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    padding: 7,
    width: deviceWidth * 0.96,
    alignSelf: 'center',
    backgroundColor: Color.white,
  },

  newCardTitle: {
    fontFamily: FontText.regular,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a3d32',
  },
  newCardSubtitle: {
    fontSize: 14,
    fontFamily: FontText.regular,
    color: '#1a3d32',
    marginTop: 0,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  tab: {
    paddingVertical: 10,
    marginHorizontal: 30,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FontText.medium,
    color: '#F1F1F1',
  },
  selectedLine: {
    marginTop: 5,
    height: 4,
    backgroundColor: '#FFB83A',
  },
  unselectedLine: {
    marginTop: 5,
    height: 2,
    marginHorizontal: 20,
    backgroundColor: '#F5F5F5', // Black line for unselected tab
  },

  containers: {
    marginHorizontal: deviceWidth * 0.05,
    marginTop: 15,
  },
  tabContainers: {},
  tabsBackground: {
    backgroundColor: Color.primary,
    borderRadius: 15,
    // padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    // paddingHorizontal:deviceWidth*0.01
  },
  tabs: {
    // paddingVertical: 10,
    // paddingHorizontal: 10,
    // backgroundColor:"red",
    height: 55,
    width: (deviceWidth * 0.9) / 7.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTab: {
    backgroundColor: 'white',
    borderRadius: 10,
    height: 40,
  },
  tabTexts: {
    fontSize: 16,
    color: Color.white,
  },
  selectedTabText: {
    color: Color.black, // Text color for the selected tab
  },
  selectedDayContainer: {
    marginTop: 20,
  },
  selectedDayText: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  dropdowns: {
    height: 20,
    backgroundColor: '#FFFFFF',
    borderColor: '#E6E6E6',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  dropdown: {
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: '#F0F0F0',
  },

  icon: {
    marginRight: 5,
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
    fontSize: 11,
    color: '#7D7D7D',
  },
  selectedTextStyle: {
    fontSize: 11,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  loc: {
    width: 14,
    height: 16,
    marginEnd: 2,
  },

  headtext: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FontText.regular,
    color: '#FEFEFE',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Color.primary,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircle2: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Color.primary,
  },
  radioSelected: {backgroundColor: '#007bff'},
  radioLabel: {fontSize: 16, color: '#000'},
});

export default Food;
