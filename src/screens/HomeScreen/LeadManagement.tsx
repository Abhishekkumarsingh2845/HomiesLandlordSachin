import {
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Linking,
  Alert,
  RefreshControl,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import moment from 'moment';

import { Color } from '../../utils/colors';
import { Img } from '../../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store';
import { myLeadRequests } from '../../redux/complaint.slice/compliant.networks';

const LeadManagement = () => {
  const insets = useSafeAreaInsets();

  const [leadRequests, setLeadRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);


  const makePhoneCall = phoneNumber => {
    const url = `tel:${phoneNumber}`;
    Linking.canOpenURL(url)
      .then(supported => {
        if (!supported) {
          Alert.alert('Error', 'Phone call not supported');
        } else {
          return Linking.openURL(url);
        }
      })
      .catch(err => console.error('An error occurred', err));
  };


  // const fetchLeadRequests = async () => {
  //   try {
  //     const response = await myLeadRequests();
  //     console.log('Raw API Response:', JSON.stringify(response));

  //     setLeadRequests(response.response);
  //     setLoading(false);
  //   } catch (err) {
  //     setError('Failed to fetch lead requests');
  //     setLoading(false);
  //   }
  // };

  const fetchLeadRequests = async (page = 1, refreshing = false) => {
    if (refreshing) setIsRefreshing(true);
    else if (page === 1) setLoading(true);
    else setLoadingMore(true);

    try {
      const response = await myLeadRequests(page)

      const [metaBlock] = response.response || [];
      const meta = metaBlock?.metadata?.[0];
      const data = metaBlock?.data || [];
      console.log("inside fetchLeadRequests", JSON.stringify(metaBlock));

      if (refreshing) {
        setLeadRequests(data);
      } else {
        setLeadRequests(prev => [...prev, ...data]);
      }

      setPage(page);
      setHasNextPage(meta?.isNext);
    } catch (err) {
      setError('Failed to fetch lead requests');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchLeadRequests(1);
  }, []);

  // fetchLeadRequests()

  const onRefresh = () => {
    fetchLeadRequests(1, true);
  };

  const loadMore = () => {
    if (!loadingMore && hasNextPage) {
      fetchLeadRequests(page + 1);
    }
  };

  const renderItem = ({ item }) => {
    const truncateName = name => {
      if (!name) return '';
      const words = name.trim().split(/\s+/);
      return words.length > 2 ? words.slice(0, 2).join(' ') + '...' : name;
    };

    return (
      <View style={styles.itemContainer}>
        <View>
          <View
            style={{
              flexDirection: 'row',
              paddingLeft: 15,
              alignItems: 'center',
            }}>
            <Image
              source={
                item?.userDetails?.profileImage
                  ? { uri: item?.userDetails?.profileImage }
                  : Img.dummyProfile
              }
              style={styles.img}
            />
            <View>
              <View style={{ flexDirection: 'row', width: '90%' }}>
                <View style={{ paddingHorizontal: 20 }}>
                  <Text style={styles.name}>{item?.userDetails?.name}</Text>
                </View>
                <View style={{ marginLeft: 'auto' }}>
                  <Image source={Img.heart} style={styles.image} />
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '80%',
                  justifyContent: 'space-around',
                  marginVertical: 3,
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {/* <Image source={Img.call} style={styles.callImg} />
                  {/* <Text style={styles.phone}>{item?.userDetails?.phone}</Text> */}
                  {/* <TouchableOpacity
                    onPress={() => makePhoneCall(item?.userDetails?.phone)}>
                    <Text style={styles.phone}>{item?.userDetails?.phone}</Text>
                  </TouchableOpacity> */}
                  <TouchableOpacity
                    onPress={() => makePhoneCall(item?.userDetails?.phone)}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Image source={Img.call} style={styles.callImg} />
                      <Text style={styles.phone}>
                        {item?.userDetails?.phone}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>

                <View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image source={Img.email} style={styles.callImg} />
                    <Text style={styles.phone}>{item?.userDetails?.email}</Text>
                  </View>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '80%',
                  justifyContent: 'space-around',
                  marginVertical: 3,
                }}>
                <View style={{ paddingHorizontal: 2 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image source={Img.hotel} style={styles.hotelImg} />
                    <Text style={[styles.hotelText, { paddingHorizontal: 5 }]}>
                      {truncateName(item?.propertyDetails?.property_name)}
                    </Text>
                  </View>
                </View>
                <View>
                  {/* <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Image source={Img.email} style={styles.callImg} />
                    <Text style={styles.phone}>{item?.createdAt}</Text>
                  </View> */}
                  <View>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      {/* <Image source={Img.email} style={styles.callImg} /> */}
                      <Text
                        style={[
                          styles.phone,
                          { color: 'black', fontFamily: FontText.regular },
                        ]}>
                        {moment(item?.createdAt).format('DD MMM YYYY, hh:mm A')}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      <LinearGradient
        colors={['#010101', '#484848']}
        style={styles.linearGradient}>
        <View
          style={[
            styles.header,
            {
              paddingTop:
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40,
            },
          ]}>
          <TouchableOpacity
            style={{ marginHorizontal: 15 }}
            onPress={() =>
              navigation.navigate('HomeTabNavigator', { screen: 'Home' })
            }>
            {' '}
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Lead Request</Text>
          </View>
          <View
            style={{
              marginLeft: 'auto',
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <Image
              source={Img.heart}
              style={[styles.setting, { marginRight: 20 }]}
            />
            {/* <Image
              source={Img.setting}
              style={[styles.setting, {marginHorizontal: 10}]}
            /> */}
          </View>
        </View>
      </LinearGradient>

      {loading ? (
        <Text>Loading...</Text>
      ) : error ? (
        <Text>{error}</Text>
      ) : (leadRequests?.length ?? 0) === 0 ? (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No Data Found</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={{ marginHorizontal: 20, marginTop: 20 }}
          showsVerticalScrollIndicator={false}
          data={leadRequests || []}
          renderItem={renderItem}
          keyExtractor={item => item._id?.toString()}
          ItemSeparatorComponent={() => <View style={{ paddingVertical: 10}} />}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
          }
          ListFooterComponent={
            loadingMore ? (
              <Text style={{ textAlign: 'center', padding: 10 }}>Loading more...</Text>
            ) : <View style={{marginBottom: 50}} />
          }
        />
      )}
    </View>
  );
};

export default LeadManagement;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 100 : 110,
  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: Color.white,
  },
  leadTxt: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#F1F1F1',
  },
  setting: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  img: {
    width: 53,
    height: 56,
    resizeMode: 'cover',
    borderRadius:8
  },
  itemContainer: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    backgroundColor: Color.white,
    paddingVertical: 18,
    boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black,
  },
  image: {
    width: 16,
    height: 15,
    resizeMode: 'contain',
    tintColor: '#101010',
  },
  callImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  phone: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: FontText.light,
    lineHeight: 12,
    color: '#0094FD',
  },
  hotelImg: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
  },
  hotelText: {
    fontSize: 10,
    fontWeight: '500',
    fontFamily: FontText.medium,
    color: Color.plctxtinpt,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noDataText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Color.black,
  },
});
