import React from 'react';
import { Img } from '../utils/ImagePath';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native';
import { FontText } from '../utils/CustomFont';
import { useNavigation } from '@react-navigation/native'; // Import navigation hook

interface PropertyProps {
  title: string;
  location: string;
  amount: string;
}

const data = [
  { id: '1', title: 'Stanza Living Hostel', location: 'Ram Nagar Noida', amount: '7,000rs Due' },
  { id: '2', title: 'PG Paradise', location: 'Sector 62 Noida', amount: '5,500rs Due' },
  { id: '3', title: 'Happy Stay', location: 'Raj Nagar Ghaziabad', amount: '6,000rs Due' },
];

const Propertys = ({ title, location, amount }: PropertyProps) => {
  const navigation = useNavigation(); 

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('HomeNavigator', { screen: 'UserPayments' })}
    >
      <View style={styles.infoSection}>
        <Image source={Img.profile} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.row}>
            <Text style={styles.subtitle}>{location}</Text>
            <View style={styles.amountContainer}>
              <Text style={styles.amountText}>{amount}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const Property = () => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Propertys title={item.title} location={item.location} amount={item.amount} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    width:'95%',
    alignSelf:"center"
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  textContainer: {
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontFamily: FontText.regular,
    fontSize: 12,
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subtitle: {
    fontFamily: FontText.regular,
    fontSize: 10,
    color: '#7d7d7d',
  },
  amountContainer: {
    backgroundColor: '#E3E3E3',
    borderRadius: 8,
    width: 90,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 12,
    fontFamily: FontText.regular,
    color: '#DC4747',
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Property;
