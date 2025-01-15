import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont'


const breakfastData = [
  { id: '1', name: 'Bread Jam' },
  { id: '2', name: 'Brinjal Sambar' },
  { id: '3', name: 'Milk' },
  { id: '4', name: 'Onion & Tomato Chutney' },
  { id: '5', name: 'Onion Uttapam' },
  { id: '6', name: 'Live Tea - Ginger' },
];

const FoodCard = () => {
  const navigation = useNavigation();



  const leftColumnData = breakfastData.slice(0, 3);
  const rightColumnData = breakfastData.slice(3);

  return (
    <TouchableOpacity style={styles.container} onPress={() => navigation.navigate('HomeNavigator', {
        screen: 'FoodMenu',
    })}>
      <View style={styles.header}>
      
        <View style={styles.rowContainer}>
  <Text style={styles.centeredText}>Breakfast</Text>
  <Image
    source={Img.calender}  
    style={styles.endImage}
  />
</View>

        <View style={styles.borderView} />
        <View style={styles.timeRow}>
          <Image source={Img.calender} style={styles.timeImage} />
          <Text style={styles.time}>07:00 AM - 10:00 AM</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.column}>
          {leftColumnData.map((item) => (
            <Text style={styles.item} key={item.id}>
              {'\u2022'} {item.name}
            </Text>
          ))}
        </View>
        <View style={styles.column}>
          {rightColumnData.map((item) => (
            <Text style={styles.item} key={item.id}>
              {'\u2022'} {item.name}
            </Text>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF8E1',
    borderRadius: 10,
    padding: 15,
    margin: 20,
    elevation: 3,
    borderColor: '#FFB83A',
    borderWidth: 2,
  },
  header: {
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFC107',
    marginBottom: 5,
  },
  headerImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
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
    color:Color.black,
    marginStart:5,
    fontFamily: FontText.regular,

  },
  borderView: {
    borderBottomWidth: 1,
    borderBottomColor: '#FFB83A',
    marginHorizontal: 0,
    paddingTop: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    flex: 1,
    marginHorizontal: 5,
  },
  item: {
    fontSize: 14,
    color: Color.black,
    marginVertical: 3,
  },
  rowContainer: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
  
    
  },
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
});

export default FoodCard;
