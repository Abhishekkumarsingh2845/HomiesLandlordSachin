import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { FontText } from '../utils/CustomFont';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';

import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { getCompliants } from '../redux/complaint.slice/compliant.networks';
import { getMyComplaints } from '../redux/complaint.slice';
import { deviceHeight } from '../utils/utli';

const RecentCard = () => {

  const getUserComplaint = useSelector((state: RootState) => state.Complaint.userComplaint);



  const dispatch = useDispatch<AppDispatch>();

  React.useEffect(() => {
    complaints();
  }, []);

  const complaints = async () => {
    try {
      await dispatch(getMyComplaints()).unwrap();
    } catch (err) {
      console.log('Error fetching static content:', err);
    }
  };

  const renderItem = (item: { item: any }) => {
    const userName = item?.userDetails?.length > 0 ? item.userDetails[0]?.name : 'Anonymous user';
    const building = item?.propertyDetails?.length > 0 ? item.propertyDetails[0]?.building : '';
    const time = item?.time || '';

    return (
      <View style={styles.itemContainer}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 }}>
          {/* <Image source={item?.img || Img.r} style={styles.img} /> */}
          <Image
                    source={
                      item?.userDetails?.[0]?.profileImage
                        ? {uri: item.userDetails[0].profileImage}
                        : Img.newProfile
                    }
                    style={styles.img}
                  />
          <View style={{ justifyContent: 'center', paddingLeft: 15 }}>
            <Text style={styles.title}>{userName}</Text>
            <Text style={styles.title}>{building}</Text>
            <Text style={styles.name}>{time}</Text>
          </View>
        </View>
      </View>
    );
  };
  const renderNoData = () => {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center',marginTop:deviceHeight * 0.2 }}>
        <Text style={{ fontFamily: FontText.bold }}>No complaints found</Text>
      </View>
    )
  }

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={getUserComplaint}
      renderItem={({ item }) => renderItem(item)}
      keyExtractor={item => item.id?.toString()}
      ItemSeparatorComponent={() => (
        <View
          style={{
            paddingVertical: 10,
          }}
        />
      )}
      ListFooterComponent={() => <View style={{ height: 50 }} />}
      ListEmptyComponent={renderNoData}
    />
  );
};

export default RecentCard;

const styles = StyleSheet.create({
  itemContainer: {
    width: '90%',
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    backgroundColor: Color.white,
    paddingVertical: 15,
    boxShadow: '0px 1px 0px rgba(240, 235, 235, 1)',
  },
  item: {
    padding: 10,
    width: 38,
    height: 38,
    backgroundColor: '#FFC800',
    borderRadius: 50,
  },
  name: {
    fontSize: 12,
    fontFamily: FontText.light,
    fontWeight: '400',
    lineHeight: 16,
    color: '#101010',
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    lineHeight: 18,
    color: '#101010',
  },
  amt: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '400',
    lineHeight: 16,
  },
  img: {
    width: 38,
    height: 38,
    resizeMode: 'contain',
    borderRadius: 19, // Circular shape

  },
});
