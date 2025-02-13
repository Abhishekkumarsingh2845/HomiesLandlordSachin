import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  ScrollView,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {updatePropertyFood} from '../redux/food.slice/networks';

const FoodList = ({foodData}) => {
  const [loading, setloading] = useState<boolean>(false);

  const bottomSheetRef = useRef(null);
  const [menu, setMenu] = useState('');
  const [time, setTime] = useState('');
  const [item, setItem] = useState('');
  const [mealData, setMealData] = useState([]);
  const [tempItems, setTempItems] = useState([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [type] = useState('LandLord');

  //   const hdupdatePropertyFood = async () => {
  //   try {
  //     setLoading(true);

  //     // Ensure all required variables are defined
  //     const propertyId = "6773a25f51be0fa4b0c3d953"; // Replace with dynamic value if needed
  //     const week = "Mon";  // Replace with dynamic value
  //     const title = "Dinner"; // Replace with dynamic value
  //     const startTime = "12:00 AM"; // Replace with dynamic value
  //     const endTime = "01:00 PM"; // Replace with dynamic value
  //     const foodItems: string[] = ["Dal", "Chawal", "Sabji"]; // Replace with dynamic value

  //     const response = await updatePropertyFood({
  //       propertyId,
  //       week,
  //       title,
  //       startTime,
  //       endTime,
  //       foodItems,
  //     });

  //     console.log('Response:', JSON.stringify(response));

  //     if (response?.status === true) {
  //       Toast.show({
  //         type: 'success',
  //         text1: 'Property food updated successfully!',
  //       });
  //     } else {
  //       Toast.show({
  //         type: 'error',
  //         text1: response?.message || 'An error occurred. Please try again later.',
  //       });
  //     }
  //   } catch (error) {
  //     console.log('Error during update:', error);
  //     Toast.show({
  //       type: 'error',
  //       text1: 'An error occurred. Please try again later.',
  //     });
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const saveMealHandler = () => {
  //   if (!menu || !time) {
  //     alert('Please enter all details for the meal!');
  //     return;
  //   }

  //   const groupedItems = [];
  //   for (let i = 0; i < tempItems.length; i += 2) {
  //     groupedItems.push(tempItems.slice(i, i + 2));
  //   }

  //   const newMeal = {
  //     id: (mealData.length + 1).toString(),
  //     title: menu,
  //     time,
  //     items: groupedItems,
  //   };

  //   setMealData([...mealData, newMeal]);
  //   setMenu('');
  //   setTime('');
  //   setTempItems([]);
  //   bottomSheetRef.current.close();
  // };

  const hdupdatePropertyFood = async meal => {
    try {
      setloading(true);

      const response = await updatePropertyFood({
        propertyId: meal.propertyId,
        week: meal.week,
        title: meal.title,
        startTime: meal.startTime,
        endTime: meal.endTime,
        foodItems: meal.foodItems,
      });

      console.log('Response:', JSON.stringify(response));

      if (response?.status === true) {
        Toast.show({
          type: 'success',
          text1: 'Property food updated successfully!',
        });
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
      setloading(false);
    }
  };

  const saveMealHandler = () => {
    if (!menu || !time) {
      alert('Please enter all details for the meal!');
      return;
    }

    // Group items in pairs of two
    const groupedItems = [];
    for (let i = 0; i < tempItems.length; i += 2) {
      groupedItems.push(tempItems.slice(i, i + 2));
    }

    // Create new meal object
    const newMeal = {
      id: (mealData.length + 1).toString(),
      title: menu,
      time,
      items: groupedItems,
      propertyId: '6773a25f51be0fa4b0c3d953', // Replace with dynamic value
      week: 'Mon', // Replace with dynamic value
      startTime: '12:00 AM', // Replace with dynamic value
      endTime: '01:00 PM', // Replace with dynamic value
      foodItems: tempItems, // Ensure it's an array of strings
    };

    // Update local state
    setMealData([...mealData, newMeal]);
    setMenu('');
    setTime('');
    setTempItems([]);

    // Call API to save the meal
    hdupdatePropertyFood(newMeal);

    // Close the bottom sheet if it's defined
    if (bottomSheetRef.current) {
      bottomSheetRef.current.close();
    }
  };

  const handleSaveAndUpdate = () => {
    if (!menu || !time) {
      alert('Please enter all details for the meal!');
      return;
    }

    // Group items in pairs of two
    const groupedItems = [];
    for (let i = 0; i < tempItems.length; i += 2) {
      groupedItems.push(tempItems.slice(i, i + 2));
    }

    // Create new meal object
    const newMeal = {
      id: (mealData.length + 1).toString(),
      title: menu,
      time,
      items: groupedItems,
      propertyId: '6773a25f51be0fa4b0c3d953', // Replace with dynamic value
      week: 'Mon', // Replace with dynamic value
      startTime: '12:00 AM', // Replace with dynamic value
      endTime: '01:00 PM', // Replace with dynamic value
      foodItems: tempItems, // Ensure it's an array of strings
    };

    // Update local state
    setMealData([...mealData, newMeal]);
    setMenu('');
    setTime('');
    setTempItems([]);

    // Call API to save the meal
    hdupdatePropertyFood(newMeal);

    // Close the bottom sheet if it's defined
    if (bottomSheetRef.current) {
      bottomSheetRef.current.close();
    }
  };

  const addItemHandler = () => {
    if (!item) {
      alert('Please enter an item!');
      return;
    }
    setTempItems([...tempItems, item]);
    setItem('');
  };

  const renderItem = (item: any) => {
    console.log('item>>>', JSON.stringify(item));

    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>{item.title}</Text>
          <Icon name="pencil-outline" size={20} color="#F4A261" />
        </View>
        <View style={styles.separator} />
        <View style={styles.timeRow}>
          <Icon name="calendar-clock-outline" size={18} color="#333" />
          <Text style={styles.timeText}>{item.startTime}</Text>
        </View>
        <View style={styles.row}>
  {item?.foodItems?.map((food, index) => (
    <View key={index} style={[styles.menuItemContainer, index % 2 === 0 ? styles.left : styles.right]}>
      <Text style={styles.menuItem}>• {food}</Text>
    </View>
  ))}
</View>

      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={foodData}
        keyExtractor={item => item.id}
        renderItem={({item}) => renderItem(item)}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => bottomSheetRef.current.open()}>
        <Text style={styles.addButtonText}>+ Add Meal</Text>
      </TouchableOpacity>

      <RBSheet
        ref={bottomSheetRef}
        height={500}
        closeOnDragDown={true}
        customStyles={{container: styles.bottomSheet}}>
        <ScrollView contentContainerStyle={styles.sheetContent}>
          <Text style={styles.label}>Meal Title</Text>
          <TextInput value={menu} onChangeText={setMenu} style={styles.input} />

          <Text style={styles.label}>Time</Text>
          <TextInput value={time} onChangeText={setTime} style={styles.input} />

          <Text style={styles.label}>Item</Text>
          <TextInput value={item} onChangeText={setItem} style={styles.input} />

          <TouchableOpacity
            style={styles.addItemButton}
            onPress={addItemHandler}>
            <Text style={styles.addButtonText}>+ Add Item</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.saveButton} onPress={saveMealHandler}>
            <Text style={styles.saveButtonText}>Save Meal</Text>
          </TouchableOpacity>
        </ScrollView>
      </RBSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 20, backgroundColor: '#F5F5F5'},

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuItemContainer: {
    width: '48%', // Adjust width for spacing
    marginVertical: 5,
  },
  left: {
    alignItems: 'flex-start',
  },
  right: {
    alignItems: 'flex-end',
  },
  menuItem: {
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FEF9E7',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F4A261',
    textAlign: 'center', // Centers the text horizontally
    flex: 1, // Ensures it takes available space
  },
  separator: {height: 1, backgroundColor: '#F4A261', marginVertical: 8},
  timeRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 8},
  timeText: {marginLeft: 5, fontSize: 14, color: '#333'},
  menuList: {flexDirection: 'column'},
  menuRow: {flexDirection: 'row', justifyContent: 'space-between'},
  menuItem: {fontSize: 14, color: '#333', marginVertical: 2},
  addButton: {
    backgroundColor: '#FF7F00',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {color: '#FFF', fontSize: 16, fontWeight: 'bold'},
  bottomSheet: {borderTopLeftRadius: 15, borderTopRightRadius: 15, padding: 20},
  sheetContent: {alignItems: 'center'},
  label: {fontSize: 14, fontWeight: '600', marginTop: 10},
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 5,
    paddingHorizontal: 10,
  },
  addItemButton: {
    backgroundColor: '#00A86B',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },
  saveButton: {
    backgroundColor: '#FF7F00',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
    width: '100%',
  },
  saveButtonText: {color: '#FFF', fontSize: 16, fontWeight: 'bold'},
});

export default FoodList;
