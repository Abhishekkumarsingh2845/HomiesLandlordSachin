import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';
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


const FoodCard = ({cardData,index,propertyID,day}:{cardData:IFoodItem,index:number,propertyID:string,day:string}) => {
  const navigation = useNavigation();
  const bottomSheetRef = useRef();
  const [selectedBatch,setSelectedBatch] = useState<any>(null);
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




  const showDatePicker = (field) => {
    setSelectedField(field);
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date) => {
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
      console.log('Response:updatePropertyFood', JSON.stringify(response));
      if (response?.status === true) {
        Toast.show({
          type: 'success',
          text1: 'Property food updated successfully!',
        });
        bottomSheetRef?.current?.close();
        setItem("");
        setMealData([])
        setFromTime("");
        setToTime('');
      } else {
        Toast.show({
          type: 'error',
          text1:
            response?.message || 'An error occurred. Please try again later.',
        });
      }
    } catch (error) {
      console.log('Error during update:', error);
      Toast.show({
        type: 'error',
        text1: 'An error occurred. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  const saveMealHandler = () => {
    // if (!menu) {
    //   alert('Please enter all details for the meal!');
    //   return;
    // }

    // const groupedItems = [];
    // for (let i = 0; i < tempItems.length; i += 2) {
    //   groupedItems.push(tempItems.slice(i, i + 2));
    // }

    // const newMeal = {
    //   id: (mealData.length + 1).toString(),
    //   title: menu,
    //   items: groupedItems,
    //   propertyId: '67aeda3834a29da97608885e',
    //   week: 'Mon',
    //   startTime: "10:00",
    //   endTime: '01:00 PM',
    //   foodItems: tempItems,
    // };

    // setMealData([...mealData, newMeal]);
    // setMenu('');
    // setTempItems([]);
  
    // hdupdatePropertyFood(newMeal);

    // if (bottomSheetRef?.current) {
    //   bottomSheetRef?.current?.close();
    // }
    if (mealData?.length < 1) {
      alert('Please add atleast one item');
      return;
    }
    console.log("fromTime",fromTime,toTime);
    
    if (fromTime == '' ||  toTime == '') {
      alert('Please add time');
      return;
    }
    let sendPayload  =  {
      "propertyId":propertyID,          
      "week":day,              
      "title": selectedBatch?.label,         
      "startTime":fromTime,       
      "endTime": toTime,         
      "foodItems": mealData 
    }
    hdupdatePropertyFood(sendPayload);
    // console.log("sendPayload---->",sendPayload);
    
  };

  const addItemHandler = () => {
    if (!item) {
      alert('Please enter an item!');
      return;
    }
    let newMealData = mealData?.length > 0 ? [...mealData , item] : [item]
    setMealData(newMealData);
    setItem('');
  };

  const OnRemoveItem = (index: number) => {
    console.log("index",index);
    let tempData = JSON.parse(JSON.stringify(mealData));
    tempData.splice(index,1);
    console.log("tempData",tempData);
    setMealData(tempData);
  };


  // const OnAddClick=()=>{
  //   setSelectedBatch(cardData);
  //   bottomSheetRef?.current?.open();
  // }
  
  const OnAddClick = () => {
    setSelectedBatch(cardData);
    setMealData(cardData?.foodItem || []);  // Populate mealData if already present
    bottomSheetRef?.current?.open();
  };
  
  const OnEditItem = () => {
    setSelectedBatch(cardData);
    setMealData(cardData?.foodItem || []); 
    setFromTime(cardData?.startTime || ''); 
    setToTime(cardData?.endTime || ''); 
    bottomSheetRef?.current?.open();
  };
  

  // Divide items into two columns
  // const leftColumnData = cardData ? cardData.slice(0, Math.ceil(cardData.length / 2)) : [];
  // const rightColumnData = cardData ? cardData.slice(Math.ceil(cardData.length / 2)) : [];
  // console.log("selected",selectedBatch);
  // console.log("mealData-======",mealData);
  // const OnEditItem=()=>{
  //   bottomSheetRef?.current?.open()
  // }
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.header}>
        <View style={styles.rowContainer}>
          <Text style={styles.centeredText}>{cardData?.label}</Text>
          {cardData?.foodItem?.length > 0 && (
            <TouchableOpacity onPress={OnEditItem} activeOpacity={1}>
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
        <View style={[styles.row,{
          flexWrap:"wrap"
        }]}>
          {cardData?.foodItem.map((item, index) => (
            <View key={`food-${index}`} style={styles.column}>
              <Text style={styles.item}>
                {'\u2022'} {item}
              </Text>
            </View>
          ))}
        </View>
      ) : (
        <TouchableOpacity style={styles.button} onPress={OnAddClick}>
          <Text style={styles.buttonText}>Add Items</Text>
        </TouchableOpacity>
      )}

      <RBSheet
        ref={bottomSheetRef}
        height={500}
        closeOnDragDown={true}
        customStyles={{container: {padding: 20}}}>
        <ScrollView>
          <Text
            style={{
              fontSize: 24,
              fontFamily: FontText.medium,
              textAlign: 'center',
            }}>
            {selectedBatch?.label ?? ''}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginVertical: 10,
            }}>
            <View style={{flex: 1}}>
              <Text style={{fontSize: 14}}>Enter Item</Text>
              <TextInput
                value={item}
                style={styles.input}
                onChangeText={setItem}
              />
              <TouchableOpacity onPress={addItemHandler}>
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
            <View style={{flex: 1}}>
              <Text style={styles.label}>From</Text>
              <View style={{position: 'relative'}}>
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
                    transform: [{translateY: -12}],
                  }}
                  onPress={() => showDatePicker('from')}>
                  <Icon name="calendar" size={24} color="gray" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={{flex: 1}}>
              <Text style={styles.label}>To</Text>
              <View style={{position: 'relative'}}>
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
                    transform: [{translateY: -12}],
                  }}
                  onPress={() => showDatePicker('to')}>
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
            style={{padding: 10, backgroundColor: 'green'}}>
            <Text style={{color: 'white'}}>Save Meal</Text>
          </TouchableOpacity>
        </ScrollView>
      </RBSheet>
    </TouchableOpacity>
  );
};

const FoodList = ({foodData,day,propertyID}:{foodData:IFoodItem | [],day:string,propertyID:string}) => {
  // console.log("foodData---->",JSON.stringify(foodData));
  return (
    <FlatList
      data={foodData || []}
      keyExtractor={(item) => item.label}
      renderItem={({ item,index }:{item:IFoodItem,index:number}) => (
        <FoodCard cardData={item} index={index} day={day} propertyID={propertyID}/>
      )}
      contentContainerStyle={styles.listContainer}
    />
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
  label: {fontSize: 14, fontWeight: '600', marginTop: 10},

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
    width:"45%"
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
});

export default FoodList;


// {Array.from(
//   {length: Math.ceil(cardData.foodItem.length / 2)},
//   (_, rowIndex) => (
//     <View
//       key={rowIndex}
//       style={{
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//       }}>
//       {cardData
//         .slice(rowIndex * 2, rowIndex * 2 + 2)
//         .map((itm, idx) => (
//           <View
//             key={`${rowIndex}-${idx}`}
//             style={{flexDirection: 'row', alignItems: 'center'}}>
//             <Text>{itm}</Text>
//             
//           </View>
//         ))}
//       {cardData.foodItem.length % 2 !== 0 &&
//         rowIndex === Math.floor(cardData.foodItem.length / 2) && (
//           <View />
//         )}
//     </View>
//   ),
// )}