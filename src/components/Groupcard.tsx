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
  { id: '1', title: 'Property group', location: 'Hi How are You', amount: '08:43 '},
  { id: '2', title: 'Property group', location: 'Hi How are You', amount: '08:43' },
  { id: '3', title: 'Property group', location: 'Hi How are You', amount: '08:43' },
];

const Propertys = ({ title, location, amount }: PropertyProps) => {
  const navigation = useNavigation(); 

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('HomeNavigator', { screen: 'Message' })}
    >
      <View style={styles.infoSection}>
        <Image source={Img.profile} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.row}>
            <Text style={styles.subtitle}>{location}</Text>
            <View style={styles.amountContainer}>
              <Text style={styles.subtitle}>{amount}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const Groupcard = () => {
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
    marginHorizontal:15
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
   
  },
  image: {
    width: 45,
    height: 45,
    borderRadius: 15,
    marginRight: 12,
  },
  textContainer: {
    justifyContent: 'center',
    flex: 1,
    
  },
  title: {
    fontFamily: FontText.regular,
    fontSize: 14,
    color: '#000',
    justifyContent: 'center',

  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subtitle: {
    fontFamily: FontText.regular,
    fontSize: 12,
    color: '#7d7d7d',
  },
  amountContainer: {
    borderRadius: 8,
    width: 90,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 12,
    fontFamily: FontText.regular,
    color: '#ff3d00',
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Groupcard;
