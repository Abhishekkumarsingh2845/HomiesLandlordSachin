import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';
import { IFoodItem } from '../Interfaces/interface';
import RBSheet from 'react-native-raw-bottom-sheet';
import { ScrollView, TextInput } from 'react-native-gesture-handler';
import { updatePropertyFood } from '../redux/food.slice/networks';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { deviceWidth } from '../utils/utli';
import { BOTTOM_PADDING_SPACE } from '../utils/DimensionApi';

const FoodCard = ({
  refetchFoodItem,
  cardData,
  index,
  propertyID,
  day,
  onAddClick,
  onEditItem
}: {
  refetchFoodItem: () => void,
  cardData: IFoodItem;
  index: number;
  propertyID: string;
  day: string;
  onAddClick:(a:IFoodItem) => void
  onEditItem:(a:IFoodItem) => void
}) => {
  console.log('FoodCard props:', { cardData, index, propertyID, day });
  const navigation = useNavigation();
  const bottomSheetRef = useRef();
  const [menu, setMenu] = useState('');
  const [item, setItem] = useState('');
  const [mealData, setMealData] = useState<IFoodItem[] | []>([]);
  const [tempItems, setTempItems] = useState([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [fromTime, setFromTime] = useState('');
  const [toTime, setToTime] = useState('');
  const [loading, setLoading] = useState<boolean>(false);
  const [items, setItems] = useState([]);

  console.log('propertyidcheck', propertyID);

  const showDatePicker = field => {
    setSelectedField(field);
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = date => {
    console.log('Selected Date:', date);
    const formattedTime = date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    if (selectedField === 'from') {
      setFromTime(formattedTime);
    } else if (selectedField === 'to') {
      setToTime(formattedTime);
    }

    hideDatePicker();
  };

  const hdupdatePropertyFood = async (payload: any) => {
    try {
      setLoading(true);
      const response = await updatePropertyFood(payload);
      if (response?.status) {
        Toast.show({
          type: 'success',
          text1: 'Property food updated successfully!',
        });
        refetchFoodItem(propertyID, day);
        bottomSheetRef?.current?.close();
        setItem('');
        setMealData([]);
        setFromTime('');
        setToTime('');
      } else {
        Toast.show({
          type: 'error',
          text1:
            response?.message || 'An error occurred. Please try again later.',
        });
      }
    } catch (error: any) {
      console.log('Error during update:', error);
      Toast.show({
        type: 'error',
        text1: error?.message || 'An error occurred. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  // const saveMealHandler = () => {
  //   if (mealData?.length < 1) {
  //     alert('Please add atleast one item');
  //     return;
  //   }
  //   console.log('fromTime', fromTime, toTime);

  //   if (fromTime == '' || toTime == '') {
  //     alert('Please add time');
  //     return;
  //   }
  //   let sendPayload = {
  //     propertyId: propertyID,
  //     week: day,
  //     title: selectedBatch?.label,
  //     startTime: fromTime,
  //     endTime: toTime,
  //     foodItems: mealData,
  //   };
  //   hdupdatePropertyFood(sendPayload);
  //   // console.log("sendPayload---->",sendPayload);
  // };

  

  const OnRemoveItem = (index: number) => {
    console.log('index', index);
    let tempData = JSON.parse(JSON.stringify(mealData));
    tempData.splice(index, 1);
    console.log('tempData', tempData);
    setMealData(tempData);
  };

  // const onAddClick = () => {
  //   setSelectedBatch(cardData);
  //   setMealData(cardData?.foodItem || []);
     
  //   bottomSheetRef?.current?.open();
  // };

  
  console.log("refetchFoodItem",refetchFoodItem);
  
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.header}>
        <View style={styles.rowContainer}>
          <Text style={styles.centeredText}>{cardData?.label}</Text>
          {cardData?.foodItem?.length > 0 && (
            <TouchableOpacity onPress={() =>onEditItem(cardData)} activeOpacity={1}>
              <Image source={Img.edits} style={styles.endImage} />
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.borderView} />
        <View style={styles.timeRow}>
          {!!cardData?.startTime && (
            <>
              <Image source={Img.calender} style={styles.timeImage} />
              <Text
                style={
                  styles.time
                }>{`${cardData?.startTime} - ${cardData?.endTime}`}</Text>
            </>
          )}
        </View>
      </View>


      {cardData && cardData?.foodItem?.length > 0 ? (
        <View
          style={[
            styles.row,
            {
              flexWrap: 'wrap',
            },
          ]}>
          {cardData?.foodItem?.map((item, index) => (
            <View key={`food-${index}`} style={styles.column}>
              <Text style={styles.item}>
                {'\u2022'} {item}
              </Text>
            </View>
          ))}
        </View>
      ) : (
        <TouchableOpacity style={styles.button} onPress={() => onAddClick(cardData)}>
          <Text style={styles.buttonText}>Add Items</Text>
        </TouchableOpacity>
      )}

      
    </TouchableOpacity>
  );
};

const FoodList = ({
  refetchFoodItem,
  foodData,
  day,
  propertyID,
  
}: {
  refetchFoodItem:()=>void,
  foodData: IFoodItem | [];
  day: string;
  propertyID: string;
}) => {
  const bottomSheetRef = useRef();
const [selectedFoodCard,setSelectedFoodCard] = useState<IFoodItem>({})
const [mealData, setMealData] = useState<IFoodItem[] | []>([]);
const [fromTime, setFromTime] = useState('');
const [toTime, setToTime] = useState('');
const [item, setItem] = useState('');
const [loading, setLoading] = useState<boolean>(false);
const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
const [selectedField, setSelectedField] = useState(null);





const OnRemoveItem = (index: number) => {
  console.log('index', index);
  let tempData = JSON.parse(JSON.stringify(mealData));
  tempData.splice(index, 1);
  console.log('tempData', tempData);
  setMealData(tempData);
};

const hideDatePicker = () => {
  setDatePickerVisibility(false);
};
const handleConfirm = date => {
  console.log('Selected Date:', date);
  const formattedTime = date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  if (selectedField === 'from') {
    setFromTime(formattedTime);
  } else if (selectedField === 'to') {
    setToTime(formattedTime);
  }

  hideDatePicker();
};
const showDatePicker = field => {
  setSelectedField(field);
  setDatePickerVisibility(true);
};
  const onAddClick = (cardData:IFoodItem) => {
    console.log("cardData",cardData)
    setSelectedFoodCard(cardData)
    setSelectedFoodCard(cardData);
    setMealData(cardData?.foodItem || []);
     
    bottomSheetRef?.current?.open();
  };

  const saveMealHandler = () => {
    if (mealData?.length < 1) {
      alert('Please add atleast one item');
      return;
    }
    console.log('fromTime', fromTime, toTime);

    if (fromTime == '' || toTime == '') {
      alert('Please add time');
      return;
    }
    let sendPayload = {
      propertyId: propertyID,
      week: day,
      title: selectedFoodCard?.label,
      startTime: fromTime,
      endTime: toTime,
      foodItems: mealData,
    };
    hdupdatePropertyFood(sendPayload);
    console.log("sendPayload---->",sendPayload);
  };

  const addItemHandler = () => {
    if (!item.trim()) {  // Trim whitespace and check if empty
      alert('Please enter a valid item!');
      return;
    }
  
    if (item.includes('\n')) {  // Prevent multi-line input
      alert('Item must be a single line!');
      return;
    }
  
    let newMealData = mealData?.length > 0 ? [...mealData, item.trim()] : [item.trim()];
    setMealData(newMealData);
    setItem('');
  };
  


  const hdupdatePropertyFood = async (payload: any) => {
    try {
      setLoading(true);
      const response = await updatePropertyFood(payload);
      if (response?.status) {
        Toast.show({
          type: 'success',
          text1: 'Property food updated successfully!',
        });
        refetchFoodItem(propertyID,day);
        bottomSheetRef?.current?.close();
        setItem('');
        setMealData([]);
        setFromTime('');
        setToTime('');
      } else {
        Toast.show({
          type: 'error',
          text1:
            response?.message || 'An error occurred. Please try again later.',
        });
      }
    } catch (error:any) {
      console.log('Error during update:', error);
      Toast.show({
        type: 'error',
        text1: error?.message || 'An error occurred. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  const onEditItem = (cardData:IFoodItem) => {
    setSelectedFoodCard(cardData);
    setMealData(cardData?.foodItem || []);
    setFromTime(cardData?.startTime || '');
    setToTime(cardData?.endTime || '');
    bottomSheetRef?.current?.open();
  };

  return (
    <>
    <FlatList
      data={foodData || []}
      keyExtractor={item => item.label}
      renderItem={({item, index}: {item: IFoodItem; index: number}) => (
        <FoodCard
         refetchFoodItem={refetchFoodItem}
          cardData={item}
          index={index}
          day={day}
          propertyID={propertyID}
          onAddClick={onAddClick}
          onEditItem={onEditItem}
        />
      )}
      contentContainerStyle={styles.listContainer}
    />
    <RBSheet
        ref={bottomSheetRef}
        height={350}
        closeOnDragDown={true}
          customStyles={{
          container: styles.bottomSheet,
        }}>
        <ScrollView>
          <Text
            style={{
              fontSize: 24,
              fontFamily: FontText.medium,
              textAlign: 'center',
            }}>
            {selectedFoodCard?.label??''}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginVertical: 10,
            }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14 }}>Enter Item</Text>
              <TextInput
                value={item}
                style={styles.input}
                onChangeText={setItem}
              />
              <TouchableOpacity 
              onPress={addItemHandler}
              >
                <Text>+ Add Item</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              width: '90%',
              flexWrap: 'wrap',
              rowGap: 15,
              flexDirection: 'row',
              columnGap: 24,
            }}>
            {mealData?.length > 0 &&
              mealData?.map((item: any, index: any) => {
                return (
                  <View
                    key={`mealItem-${index}`}
                    style={{
                      paddingHorizontal: 20,
                      height: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'white',
                      borderWidth: 2,
                      borderColor: Color.black + '50',
                      borderRadius: 10,
                    }}>
                    <TouchableOpacity
                      onPress={() => OnRemoveItem(index)}
                      activeOpacity={1}
                      style={{
                        position: 'absolute',
                        width: 25,
                        height: 25,
                        justifyContent: 'center',
                        alignItems: 'center',
                        right: -15,
                        top: -10,
                        backgroundColor: Color.primary,
                        borderRadius: 20,
                      }}>
                      <Icon name="close" size={15} color="white" />
                    </TouchableOpacity>
                    <Text
                      style={{
                        fontSize: 17,
                        fontFamily: FontText.medium,
                        color: Color.black,
                      }}>
                      {item}
                    </Text>
                  </View>
                );
              })}
          </View>

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginVertical: 10,

            }}>
            <View style={{ flex: 1, marginEnd: 10 }}>
              <Text style={styles.label}>From</Text>
              <View style={{ position: 'relative' }}>
                <TextInput
                  style={styles.input}
                  value={fromTime}
                  placeholder="Select Time"
                  editable={false}
                />
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: [{ translateY: -12 }],
                  }}
                  onPress={() => showDatePicker('from')}
                  >
                  <Icon name="calendar" size={24} color="gray" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.label}>To</Text>
              <View style={{ position: 'relative' }}>
                <TextInput
                  style={styles.input}
                  value={toTime}
                  placeholder="Select Time"
                  editable={false} // Prevent manual input
                />
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: [{ translateY: -12 }],
                  }}
                  onPress={() => showDatePicker('to')}
                  >
                  <Icon name="calendar" size={24} color="gray" />
                </TouchableOpacity>
              </View>
            </View>

            <DateTimePickerModal
              isVisible={isDatePickerVisible}
              mode="time"
              onConfirm={handleConfirm}
              onCancel={hideDatePicker}
            />
          </View>
          <TouchableOpacity
            onPress={saveMealHandler}
            style={{
              padding: 10,
              backgroundColor: Color.primary,
              borderRadius: 10,
              marginTop: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text
              style={{
                color: 'white',
                textAlign: 'center',
                fontFamily: FontText.medium,
              }}>
              Save Meal
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </RBSheet>
      </>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  container: {
    backgroundColor: '#FFF8E1',
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    elevation: 3,
    marginHorizontal: 10,
    borderColor: '#FFB83A',
    borderWidth: 2,
  },
  header: {
    marginBottom: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: { fontSize: 14, fontWeight: '600', marginTop: 10 },

  centeredText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    color: Color.primary,
    fontFamily: FontText.regular,
  },
  endImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  borderView: {
    borderBottomWidth: 1,
    borderBottomColor: '#FFB83A',
    marginHorizontal: 0,
    paddingTop: 5,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  timeImage: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
    marginRight: 8,
  },
  time: {
    fontSize: 14,
    color: Color.black,
    marginStart: 5,
    fontFamily: FontText.regular,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    width: '45%',
  },
  item: {
    fontSize: 14,
    color: Color.black,
    marginVertical: 3,
  },
  button: {
    backgroundColor: '#FFB83A',
    paddingVertical: 10,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontFamily: FontText.regular,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 5,
    paddingHorizontal: 10,
  },
  labels: {
    fontSize: 24,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'left',
    alignItems: 'flex-start',
  },
  bottomSheet: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    padding: 7,
    width: deviceWidth * 0.96,
    alignSelf: 'center',
    backgroundColor: Color.white,
  },
});

export default FoodList;
