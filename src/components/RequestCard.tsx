import React from 'react';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont'
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const RequestCard = () => {
  const navigation = useNavigation(); // Access navigation object

  const complaints = [
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'mailto:daniela@gmail.com', id: '12345678', room: '105', image: 'https://placekitten.com/40/40' },
    { name: 'John Doe', contact: '+463 634 6774', email: 'mailto:john.doe@gmail.com', id: '12345679', room: '106', image: 'https://placekitten.com/40/40' },
    { name: 'Jane Smith', contact: '+463 634 6774', email: 'mailto:jane.smith@gmail.com', id: '12345680', room: '107', image: 'https://placekitten.com/40/40' },
    // Add more complaints as needed
  ];

  return (
    <ScrollView style={styles.container}>
      {complaints.map((complaint, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => navigation.navigate('HomeNavigator', {
            screen: 'ComplaintRequest',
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
          <Text style={styles.complaintIdText}>
            Complaints ID: {complaint.id}
          </Text>
          <Text style={styles.complaintIdText}>
            Room No: {complaint.room}
          </Text>
        </TouchableOpacity>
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
    overflow: 'hidden', // Ensures content stays inside the card
    flexDirection: 'column', // Ensures content aligns correctly in the card
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'nowrap', // Ensures the content stays within bounds
  },
  complaintIdText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#555555',
    marginBottom: 3,
  },
  image: {
    width: 20,
    height: 20,
    borderRadius: 20,
    marginLeft: 'auto', 
    maxWidth: '100%', 
  },
  name: {
    fontSize: 14,
    fontFamily: FontText.bold,
    flexShrink: 1, 
  },
});

export default RequestCard;
