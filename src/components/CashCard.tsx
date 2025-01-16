import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { FontText } from '../utils/CustomFont';

const CashCard = () => {
  const data = [
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'daniela@gmail.com', rent: 5000 },
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'daniela@gmail.com', rent: 5000 },
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'daniela@gmail.com', rent: 5000 },
  ];

  return (
    <ScrollView style={styles.container}>
      {data.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.complaintIdText}>{item.contact} | {item.email}</Text>
          <Text style={styles.name}>Rent - {item.rent}/-</Text>
          <View style={styles.actions}>
            <TouchableOpacity style={styles.acceptButton}>
              <Text style={styles.buttonText1}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.rejectButton}>
              <Text style={styles.buttonText}>Reject</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0', padding: 16 },
  card: { backgroundColor: '#fff', padding: 16, marginBottom: 16, borderRadius: 8, elevation: 4 },
  name: { fontSize: 14, fontFamily:FontText.medium, marginBottom: 0 },
  actions: { flexDirection: 'row', marginTop: 10 },
  acceptButton: { 
    backgroundColor: '#ffa726', 
    padding: 0, 
    borderRadius: 8, 
    marginRight: 10,
    width: 88, 
    height: 35, 
    justifyContent: 'center', 
    alignItems: 'center',
  },
  rejectButton: { 
    backgroundColor: '#FFFFFF', 
    padding: 0, 
    borderRadius: 8, 
    fontFamily:FontText.light,
    borderWidth: 1,  
    borderColor: '#ffa726', 
    width: 88, 
    height: 35, 
    justifyContent: 'center', 
    alignItems: 'center',
  },
  buttonText: { color: '#FFB83A',fontFamily:FontText.medium, fontWeight: '400', },
  buttonText1: { color: '#FFFFFF',fontFamily:FontText.medium, fontWeight: '400',},
  complaintIdText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#555555',
    
   
  }
});

export default CashCard;
