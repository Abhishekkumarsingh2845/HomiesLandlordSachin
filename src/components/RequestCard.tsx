import React from 'react';
import {Img} from '../utils/ImagePath';
import {FontText} from '../utils/CustomFont';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../redux/store';
import {
  getMyComplaints,
  getMyFilter,
  getMyDelete,
} from '../redux/complaint.slice'; // Import deleteComplaint
import {getdeletes} from '../redux/static.slice';
import Toast from 'react-native-toast-message';

const RequestCard = () => {
  const navigation = useNavigation();
  const getUserComplaint = useSelector(
    (state: RootState) => state.Complaint.userComplaint,
  );

  const dispatch = useDispatch<AppDispatch>();

  React.useEffect(() => {
    console.log('inside useFocus');

    const unsubscribe = navigation.addListener('focus', () => {
      fetchComplaints();
    });

    return unsubscribe;
  }, []);

  const fetchComplaints = async () => {
    const body = {status: 'Pending'}; // Pass 'Pending' as status

    try {
      await dispatch(getMyFilter(body)).unwrap();
    } catch (err) {
      console.log('Error fetching complaints:', err);
    }
  };

  const handleDeleteComplaint = async (complaintId: string) => {
    try {
      const res = await dispatch(getMyDelete({complaintId})).unwrap();
      console.log('res inside 54', JSON.stringify(res));
      if (res?.status === 200) {
        Toast.show({
          type: 'success',
          text1: res?.message,
        });
        fetchComplaints();
      }
    } catch (err) {
      console.log('Error deleting complaint:', err);
    }
  };

  

  const renderItem = ({item, index}: {item: any; index: number}) => {
    console.log('Complaint Item:', JSON.stringify(item));
    return (
      <TouchableOpacity
        key={index}
        style={styles.card}
        onPress={() =>
          navigation.navigate('HomeNavigator', {
            screen: 'ComplaintRequest',
            params: {complaint: item},
          })
        }>
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{item?.userDetails[0]?.name}</Text>

          {/* Delete Button */}
          <TouchableOpacity onPress={() => handleDeleteComplaint(item?._id)}>
            <Image source={Img.delete} style={styles.image} />
          </TouchableOpacity>
        </View>

      
         <Text style={styles.complaintIdText}>
                  {item?.contact ?? 'N/A'} | {item?.userDetails?.[0]?.email ?? 'N/A'}
                </Text>
        <Text style={styles.complaintIdText}>
          Complaint ID: {item?.complaint_id ?? 'N/A'}
        </Text>
        <Text style={styles.complaintIdText}>
          Room No: {item?.propertyDetails?.[0]?.building ?? 'N/A'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={getUserComplaint}
        renderItem={renderItem}
        keyExtractor={item => item.id?.toString() ?? Math.random().toString()}
        ItemSeparatorComponent={() => <View style={{paddingVertical: 10}} />}
        ListFooterComponent={() => <View style={{height: 50}} />}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f0f0f0', padding: 16},
  card: {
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
    justifyContent: 'space-between', // Pushes delete icon to the right
    flexWrap: 'nowrap',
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
    maxWidth: '100%',
  },
  name: {
    fontSize: 14,
    fontFamily: FontText.bold,
    flexShrink: 1,
  },
});

export default RequestCard;
