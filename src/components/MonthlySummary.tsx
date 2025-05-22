import { ActivityIndicator, FlatList, Image, Platform, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { RootState } from '../redux/store';
import { useSelector } from 'react-redux';
import { getDashBoardDetailsLandLord } from '../redux/profile.slice/networks';
import CustomDropdown from './CustomDropDown';
import { Color } from '../utils/colors';
import { RefreshControl } from 'react-native';


const MonthlySummary = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [dashboardData, setDashboardData] = useState<any>([]);
  const [value, setValue] = useState<string | null>(null);

  const { selectedProperty, propertyListing } = useSelector(
    (state: RootState) => state.foodSlice
  );
  const currentMonth = new Date().toLocaleString('default', { month: 'long' });

  const propertyData = propertyListing.map(property => ({
    label: property.propertyName,
    value: property.propertyID,
  }));


  useEffect(() => {
    if (propertyData.length > 0 && value === null) {
      setValue(propertyData[0].value);
    }
  }, [propertyData]);

  useEffect(() => {
    if (value) {
      fetchDashboardDetails(value);
    }
  }, [value]);

  const flattenDashboardData = (rawData) => {
    const flatData = [];
    const { data1, data2 } = rawData?.number || {};

    const iconMap = {
      // totalComplaints: require('../../assets/images/chatt.png'),
      totalDisputes: require('../assets/images/disputes.png'),
      totalLeaveReq: require('../assets/images/leaveReq.png'),
      totalVisitReq: require('../assets/images/visitReq.png'),
      totalCollection: require('../assets/images/collection.png'),
    };

    const processSection = (dataSection) => {
      return Object.entries(dataSection || {}).map(([key, value]) => ({
        id: key,
        number: value,
        desc: key.replace(/([A-Z])/g, ' $1').trim(),
        icon: iconMap[key] || null,
      }));
    };

    flatData.push(...processSection(data1));
    flatData.push(...processSection(data2));

    return flatData;
  };

  const flatDashboardData = dashboardData
    ? dashboardData.flatMap((item) => flattenDashboardData(item))
    : []

  const fetchDashboardDetails = async (selectedPropertyId: string) => {
    setLoading(true);
    try {
      const response = await getDashBoardDetailsLandLord("Month", selectedPropertyId);

      if (response?.status && response?.response?.data) {
        const formattedData = Object.keys(response.response.data).map(key => ({
          id: key,
          number: response.response.data[key],
          desc: key.replace(/([A-Z])/g, ' $1').trim(),
          img: require('../../src/assets/images/collection.png'),
        }));
        setDashboardData(formattedData);
      } else {
        console.error('Error fetching dashboard data:', response?.message);
      }
    } catch (error) {
      console.error('API Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <View style={styles.headerContainer}>
        <Text style={styles.overView}>{currentMonth} Summary</Text>

        <View style={styles.dropdownContainer}>
          {/* {loading ? (
            <ActivityIndicator size={'large'} color={Color.primary} />
          ) : ( */}
          <CustomDropdown
            data={propertyData}
            value={value}
            onChange={setValue}
            placeholder="Select Property"
          />

          {/* )} */}
        </View>
      </View>

      {/* {loading ? (
        <ActivityIndicator size={'large'} color={Color.primary} />
      ) : */}
      (
      {/* <View> */}
        <FlatList
          contentContainerStyle={{ marginHorizontal: 0 }}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={flatDashboardData}
          renderItem={({ item }) => {
            // console.log("inside renderItem", JSON.stringify(item));
            if (item?.desc === "total Complaints" || item?.desc === "total Disputes" || item?.desc === "total Leave Req") {
              return null;
            }
            return (
              <View style={styles.subContent}>
                <View style={{ padding: 10 }}>
                  <Text style={styles.numbert}>{item?.number}</Text>
                </View>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingHorizontal: 10
                }}>
                  <Text style={[
                    styles.desc,
                    { width: Platform.OS === 'android' ? '85%' : '80%' }
                  ]}>
                    {item?.desc}
                  </Text>
                  {item?.desc === "total Visit Req" && <Image source={require('../assets/images/visitReq.png')} style={styles.visitImage} />}
                  {item?.desc === "total Collection" && <Image source={require('../assets/images/leaveReq.png')} style={styles.visitImage} />}
                </View>
              </View>
            )

          }
          }
          keyExtractor={item => item.id.toString()}
          ItemSeparatorComponent={() => <View style={{ paddingHorizontal: 4}} />}
          ListFooterComponent={() => <View style={{ marginHorizontal: 0 }} />}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={() => fetchDashboardDetails(value)}
              colors={[Color.primary]}
              tintColor={Color.primary}
            />
          }
        />
      {/* </View> */}

      )
      {/* } */}
    </View>
  );
};

export default MonthlySummary;

const styles = StyleSheet.create({
  subContent: {
    backgroundColor: '#FFCF9D1A',
    borderColor: '#FF945780',
    borderWidth: 1,
    borderRadius: 8,
    width: 144,
    height: 94
  },
  dropdownContainer: {
    flex: 1,
    alignItems: 'flex-end',
    minHeight: 40, // Ensure consistent height during loading
    justifyContent: 'center',
  },
  loadingText: {
    color: '#0094FD',
    fontSize: 14,
    paddingRight: 10,
  },
  numbert: {
    fontSize: 20,
    fontWeight: '500',
    color: '#0094FD',
  },
  desc: {
    fontSize: 12,
    fontWeight: '400',
    color: '#000',
    lineHeight: 18,
  },
  image: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  overView: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
    alignSelf: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
  visitImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});