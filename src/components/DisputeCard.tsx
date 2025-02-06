import React from 'react';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Color } from '../utils/colors';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { getMyDispute } from '../redux/complaint.slice';
import { FlatList } from 'react-native-gesture-handler';
import { IUserDispute } from '../Interfaces/interface';

const Disputecard = () => {
  const navigation = useNavigation();

  const getUserDispute = useSelector(
    (state: RootState) => state.Complaint.userDispute
  );

  console.log('User Dispute from Redux:', getUserDispute);

  const dispatch = useDispatch<AppDispatch>();

  React.useEffect(() => {
    console.log('Fetching User Dispute...');
    fetchDispute();
  }, []);

  const fetchDispute = async () => {
    try {
      const response = await dispatch(getMyDispute()).unwrap();
    } catch (err) {
      console.log('Error fetching disputes:', err);
    }
  };

  const renderItem = ({ item }: { item: IUserDispute }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.nameContainer}>
        <Text style={styles.name}>{item.propertyName ?? ''}</Text>
        <Image source={Img.delete} style={styles.image} />
      </View>


      <Text style={styles.complaintIdText}>
        Dispute ID: {item.dispute_id ?? ''} 
      </Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      style={{ marginTop: 10 }}
      data={getUserDispute}
      renderItem={renderItem}
      keyExtractor={(item) => item._id.toString()}
      // contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      ListFooterComponent={() => <View style={{ marginBottom: 50 }} />}
    />
  );

};


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0', padding: 16 },
  card: {
    width: '90%', alignSelf: "center",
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
    lineHeight: 12,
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
