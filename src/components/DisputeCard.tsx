import React, { useState } from 'react';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont';
import { View, Text, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Color } from '../utils/colors';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { getDeleteDis, getMyDispute } from '../redux/complaint.slice';
import { FlatList } from 'react-native-gesture-handler';
import { IUserDispute } from '../Interfaces/interface';
import Toast from 'react-native-toast-message';
import { deviceHeight } from '../utils/utli';

const Disputecard = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setloading] = useState<boolean>(false);

  const getUserDispute = useSelector(
    (state: RootState) => state.Complaint.userDispute
  );

  // React.useEffect(() => {
  //   fetchDispute();
  // }, []);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDispute();
    });

    return unsubscribe;
  }, [navigation]);

  const fetchDispute = async () => {
    setloading(true);
    try {
      const response = await dispatch(getMyDispute()).unwrap();
      console.log('Response from fetchDispute:', JSON.stringify(response));
      setloading(false);

    } catch (err) {
      console.log('Error fetching disputes:', err);
      setloading(false);
    }
  };

  const handleDeleteComplaint = async (disputeId: string) => {
    try {
      const res = await dispatch(getDeleteDis({ disputeId: disputeId })).unwrap();
      console.log('Response from delete:', JSON.stringify(res));
      if (res?.status === 200) {
        Toast.show({
          type: 'success',
          text1: res?.message || 'Complaint deleted successfully',
        });
        fetchDispute();
      } else {
        Toast.show({
          type: 'error',
          text1: 'Failed to delete the complaint',
        });
      }
    }
    catch {
      console.log('Error in deleting the complaint');
    }
  }


  // Render each dispute item
  const renderItem = ({ item }: { item: IUserDispute }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.nameContainer}>
        <Text style={styles.name}>{item.propertyName ?? ''}</Text>

        {/* Delete Button */}
        <TouchableOpacity onPress={() => handleDeleteComplaint(item._id)}>
          <Image source={Img.delete} style={styles.image} />
        </TouchableOpacity>
      </View>

      <Text style={styles.complaintIdText}>
        Dispute ID: {item.dispute_id ?? ''}
      </Text>
    </TouchableOpacity>
  );

  const renderNoData = () => {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: deviceHeight * 0.4 }}>
        <Text style={{ fontFamily: FontText.bold }}>No disputes yet</Text>
      </View>
    )
  }

  return (
    loading ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator color={Color.primary} size={'large'} /> </View> :
      <FlatList
        style={{ marginTop: 10 }}
        data={getUserDispute}
        renderItem={renderItem}
        keyExtractor={(item) => item._id.toString()}
        // contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderNoData}
        ListFooterComponent={<View style={{ height: 50 }} />}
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
    overflow: 'hidden',
    flexDirection: 'column',
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // This pushes the delete icon to the right
    flexWrap: 'nowrap',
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
    maxWidth: '100%',
  },
  name: {
    fontSize: 14,
    fontFamily: FontText.medium,
    flexShrink: 1,
  },
});

export default Disputecard;
