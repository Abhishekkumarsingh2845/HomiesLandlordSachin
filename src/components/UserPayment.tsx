import React from 'react';
import { FontText } from '../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

const UserPayment = () => {
  const navigation = useNavigation();

  const data = [
    { name: 'Daniela Chikitani', contact: '+463 634 6774', email: 'mailto:daniela@gmail.com', rent: 5000, status: 'paid' },
    { name: 'John Doe', contact: '+463 634 6774', email: 'mailto:johndoe@gmail.com', rent: 6000, status: 'due' },
    { name: 'Alice Smith', contact: '+463 634 6774', email: 'mailto:alice@gmail.com', rent: 7000, status: 'paid' },
  ];

  return (
    <ScrollView style={styles.container}>
      {data.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => navigation.navigate('HomeNavigator', { screen: 'Transaction' })}
        >
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.complaintIdText}>{item.contact} | {item.email}</Text>
          <View style={styles.rentContainer}>
            <Text style={styles.name}>Rent: {item.rent}/-</Text>
            <Text style={[styles.statusText, item.status === 'paid' ? styles.paid : styles.due]}>
              {item.status === 'paid' ? 'Paid' : 'Due'}
            </Text>
          </View>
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
  },
  name: { fontSize: 14, fontFamily: FontText.medium },
  rentContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  statusText: { fontSize: 14, fontFamily: FontText.medium },
  paid: { color: '#388E3C' },
  due: { color: '#D32F2F' },
  complaintIdText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#555555',
  },
});

export default UserPayment;
