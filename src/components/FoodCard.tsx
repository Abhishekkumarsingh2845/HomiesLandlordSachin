import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';

// Example data for multiple cards
const mealData = [
  {
    id: '1',
    title: 'Breakfast',
    time: '07:00 AM - 10:00 AM',
    items: [
      { id: '1', name: 'Bread Jam' },
      { id: '2', name: 'Brinjal Sambar' },
      { id: '3', name: 'Milk' },
      { id: '4', name: 'Onion & Tomato Chutney' },
      { id: '5', name: 'Onion Uttapam' },
      { id: '6', name: 'Live Tea - Ginger' },
    ],
  },
  {
    id: '2',
    title: 'Breakfast',
    time: '12:00 PM - 02:00 PM',
    items: [
      { id: '1', name: 'Bread Jam' },
      { id: '2', name: 'Brinjal Sambar' },
      { id: '3', name: 'Milk' },
      { id: '4', name: 'Onion & Tomato Chutney' },
      { id: '5', name: 'Onion Uttapam' },
      { id: '6', name: 'Live Tea - Ginger' },
    ],
  },
  {
    id: '2',
    title: 'Breakfast',
    time: '12:00 PM - 02:00 PM',
    items: [
      { id: '1', name: 'Bread Jam' },
      { id: '2', name: 'Brinjal Sambar' },
      { id: '3', name: 'Milk' },
      { id: '4', name: 'Onion & Tomato Chutney' },
      { id: '5', name: 'Onion Uttapam' },
      { id: '6', name: 'Live Tea - Ginger' },
    ],
  },
];

const FoodCard = ({ title, time, items }) => {
  const navigation = useNavigation();

  // Divide items into two columns
  const leftColumnData = items.slice(0, Math.ceil(items.length / 2));
  const rightColumnData = items.slice(Math.ceil(items.length / 2));

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() =>
        navigation.navigate('HomeNavigator', {
          screen: 'FoodMenu',
        })
      }
    >
      <View style={styles.header}>
        <View style={styles.rowContainer}>
          <Text style={styles.centeredText}>{title}</Text>
          <Image source={Img.edits} style={styles.endImage} />
        </View>
        <View style={styles.borderView} />
        <View style={styles.timeRow}>
          <Image source={Img.calender} style={styles.timeImage} />
          <Text style={styles.time}>{time}</Text>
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

const FoodList = () => {
  return (
    <FlatList
      data={mealData}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <FoodCard title={item.title} time={item.time} items={item.items} />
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
    marginHorizontal:10,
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
    flex: 1,
    marginHorizontal: 5,
  },
  item: {
    fontSize: 14,
    color: Color.black,
    marginVertical: 3,
  },
});

export default FoodList;
