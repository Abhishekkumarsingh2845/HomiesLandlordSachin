import React from 'react';
import { Img } from '../utils/ImagePath';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { getMyComplaints, getMyDelete } from '../redux/complaint.slice';
import { FlatList } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';

const ListingCard = () => {
  const navigation = useNavigation();
  const getUserComplaint = useSelector(
    (state: RootState) => state.Complaint.userComplaint, // This assumes 'userComplaint' is in state
  );
  const dispatch = useDispatch<AppDispatch>();

  React.useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      await dispatch(getMyComplaints()).unwrap();
    } catch (err) {
      console.log('Error fetching complaints:', err);
    }
  };

    const handleDeleteComplaint = async (complaintId: string) => {
      try {
        const res = await dispatch(getMyDelete({ complaintId })).unwrap();
        if (res?.status === 200) {
          Toast.show({
            type: 'success',
            text1: res?.message,
          });
          fetchComplaints();
        }
        else  {
          Toast.show({
            type: 'error',
            text1: 'something went wrong!',
            text2 : 'Please try again'
          });
        }
      } catch (err) {
        console.log('Error deleting complaint:', err);
      }
    };

  // Render function for each item
  const renderItem = ({ item }: { item: any }) => {
    console.log('Complaint Item:', JSON.stringify(item)); // Check if data exists

    return (
      <View
        style={styles.card}
        onTouchEnd={() => navigation.navigate('ComplaintDetails', { complaintId: item._id })} // Assuming you have a complaint details screen
      >
        <View style={styles.nameContainer}>
          {/* Displaying name of the person who complained */}
          <Text style={styles.name}>{item?.userDetails?.[0]?.name ?? ''}</Text>
          <TouchableOpacity style={{marginLeft:"auto",marginRight:5}} onPress={() => handleDeleteComplaint(item._id)}>
          <Image source={Img.delete} style={styles.image} /> 
          </TouchableOpacity>
        {/* Assuming Img.delete is a delete icon */}
        </View>

        <Text style={styles.complaintIdText}>
          {item?.contact ?? 'N/A'} | {item?.userDetails?.[0]?.email ?? 'N/A'}
        </Text>

        {/* Displaying complaint ID */}
        <Text style={styles.complaintIdText}>
          Complaint ID: {item?.complaint_id ?? 'N/A'}
        </Text>
        {/* Displaying Room details */}
        <Text style={styles.complaintIdText}>
          Room No: {item?.propertyDetails?.[0]?.building ?? 'N/A'}
        </Text>



        {/* Accept button */}
        <View style={styles.containers}>
          <View style={styles.row}>
            <View style={styles.greenCircle} />
            <Text style={styles.text}>Accept</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={getUserComplaint}
        renderItem={renderItem}
        keyExtractor={(item) => item._id.toString() ?? Math.random().toString()}
        ItemSeparatorComponent={() => <View style={{ paddingVertical: 0 }} />}
        ListFooterComponent={() => <View style={{ height: 50 }} />}
      />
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
  },
  row: {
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
    marginStart: 4,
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
    marginBottom: 3,
  },
});

export default ListingCard;
