import React from 'react';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont'
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Color } from '../utils/colors';

const Disputecard = () => {
  const navigation = useNavigation(); // Access navigation object

  const complaints = [
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'daniela@gmail.com', id: '12345678', room: 'Dispute ID : 001', image: 'https://placekitten.com/40/40' },
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'john.doe@gmail.com', id: '12345679', room: 'Dispute ID : 001', image: 'https://placekitten.com/40/40' },
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'jane.smith@gmail.com', id: '12345680', room: 'Dispute ID : 001', image: 'https://placekitten.com/40/40' },
    // Add more complaints as needed
  ];

  return (
    <ScrollView style={styles.container}>
      {complaints.map((complaint, index) => (
        <View
          key={index}
          style={styles.card}
        >
          <View style={styles.nameContainer}>
            {/* Display name first */}
            <Text style={styles.name}>{complaint.name}</Text>

            {/* Display image at the end */}
            <Image
              source={Img.delete} // Replace with the correct image path or URL
              style={styles.image}
            />
          </View>

          <Text style={styles.complaintIdText}>
            {complaint.room}
          </Text>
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
    overflow: 'hidden', // Ensures content stays inside the card
    flexDirection: 'column', // Ensures content aligns correctly in the card
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'nowrap', // Ensures the content stays within bounds
  },
  complaintIdText: {
    fontSize: 12,
    fontWeight: '500',
    color: Color.clr73,
    lineHeight: 12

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
    fontFamily: FontText.medium,
    flexShrink: 1,
  },
});

export default Disputecard;
