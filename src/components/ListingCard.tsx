import React from 'react';
import { Img } from '../utils/ImagePath';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const ListingCard = () => {
  const navigation = useNavigation(); 

  const complaints = [
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'mailto:daniela@gmail.com', id: '12345678', room: '105', image: 'https://placekitten.com/40/40' },
    { name: 'John Doe', contact: '+463 634 6774', email: 'mailto:john.doe@gmail.com', id: '12345679', room: '106', image: 'https://placekitten.com/40/40' },
    { name: 'Jane Smith', contact: '+463 634 6774', email: 'mailto:jane.smith@gmail.com', id: '12345680', room: '107', image: 'https://placekitten.com/40/40' },
  ];

  return (
    <ScrollView style={styles.container}>
      {complaints.map((complaint, index) => (
        <View
          key={index}
          style={styles.card}
          onPress={() => navigation.navigate('HomeNavigator', {
            screen: 'UserDetails',
          })}
        >
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{complaint.name}</Text>

            <Image
              source={Img.delete} 
              style={styles.image}
            />
          </View>
          <Text style={styles.complaintIdText}>{complaint.contact} | {complaint.email}</Text>
          <Text style={styles.complaintIdText}>Complaints ID: {complaint.id}</Text>
          <Text style={styles.complaintIdText}>Room No: {complaint.room}</Text>
        <View style={styles.containers}>
      <View style={styles.row}>
        <View style={styles.greenCircle} />
        <Text style={styles.text}>Accept</Text>
      </View>
    </View>
      </View>
                 
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0', padding: 16 },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 16,
    borderRadius: 8,
    elevation: 4,
    overflow: 'hidden',
    flexDirection: 'column', 
  }, row: {
    flexDirection: 'row',
    alignItems: 'center', // Centers items vertically
  },
  containers: {
    flex: 1,
 
  },
  text: {
    fontSize: 16,
    color: 'green',
    marginTop: 10, // Add some spacing before the circle
marginStart:4,
    alignItems: 'center', // Centers items vertically

  },
  
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'nowrap', 
  },
  image: {
    width: 20,
    height: 20,
    borderRadius: 20,
    marginLeft: 'auto', // Moves the image to the end of the row
    maxWidth: '100%', // Prevents the image from overflowing
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    flexShrink: 1, // Ensures name doesn't overflow
  },
  greenCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    flexDirection: 'row', 
    backgroundColor: 'green',
    marginTop: 10, // Add some spacing before the circle
  },
  complaintIdText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#555555',
    marginBottom:3,
   
  }
});

export default ListingCard;
