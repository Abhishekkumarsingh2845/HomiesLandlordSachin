import React from 'react';
import { Img } from '../utils/ImagePath';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native';
import { FontText } from '../utils/CustomFont';
import { useNavigation } from '@react-navigation/native'; // Import navigation hook

interface PropertyProps {
  title: string;
  location: string;
}

const data = [
  { id: '1', title: 'Rent paid Successful', location: '08 Aug, 2024, 11:49 AM' },
  { id: '2', title: 'Rent paid Successful', location: '08 Aug, 2024, 11:49 AM' },
  { id: '3', title: 'Rent paid Successful', location: '08 Aug, 2024, 11:49 AM' },
];

const Propertys = ({ title, location }: PropertyProps) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.infoSection}>
        <Image source={Img.profile} style={styles.image} />
        
        <View style={styles.textContainer}>
          <Text style={styles.subtitle}>{title}</Text>
          <View style={styles.row}>
            <Text style={styles.subtitle}>{location}</Text>
           
          </View>
        </View>
        
      </View>

      <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Download</Text>
            </TouchableOpacity>
    </TouchableOpacity>
  );
};

const TransactionCard = () => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Propertys title={item.title} location={item.location} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  textContainer: {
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
    fontSize: 12,
    color: '#7d7d7d',
  },
  button: {
    backgroundColor: '#FFB83A', 
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,   
    width:85,
    position:"absolute",
    right:"3%"
  },
  buttonText: {
    fontSize: 12,
    fontFamily: FontText.medium,
    color: '#FFFFFF',
    
  },
});

export default TransactionCard;
