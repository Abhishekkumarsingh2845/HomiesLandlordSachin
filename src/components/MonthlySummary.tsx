import {FlatList, Image, Platform, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Dropdown} from 'react-native-element-dropdown';
import {RootState} from '../redux/store';
import {useSelector} from 'react-redux';
import {getDashBoardDetailsLandLord} from '../redux/profile.slice/networks';

const MonthlySummary = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [dashboardData, setDashboardData] = useState<any>([]);
  const [value, setValue] = useState<string | null>(null); // Selected property ID

  const {selectedProperty, propertyListing} = useSelector(
    (state: RootState) => state.foodSlice
  );
  const currentMonth = new Date().toLocaleString('default', { month: 'long' });


  // Populate dropdown options
  const propertyData = propertyListing.map(property => ({
    label: property.propertyName,
    value: property.propertyID,
  }));

  useEffect(() => {
    if (value) {
      fetchDashboardDetails(value);
    }
  }, [value]); // Runs when value (propertyID) changes

  const fetchDashboardDetails = async (selectedPropertyId: string) => {
    setLoading(true);
    try {
      const response = await getDashBoardDetailsLandLord(undefined, selectedPropertyId);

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
      <Dropdown
        style={styles.dropdown}
        data={propertyData}
        search
        labelField="label"
        valueField="value"
        placeholder="Select Property"
        value={value}
        placeholderStyle={{color: '#0094FD', padding: 10}}
        onChange={item => {
          setValue(item.value);
          fetchDashboardDetails(item.value); // API call on selection
        }}
        iconStyle={{width: 24, height: 24, tintColor: '#0094FD'}}
      />
    </View>
  </View>
  

      {loading ? <Text>Loading...</Text> : (
        <FlatList
          contentContainerStyle={{marginHorizontal: 15}}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={dashboardData}
          renderItem={({item}) => (
            <View style={styles.subContent}>
              <View style={{padding: 10}}>
                <Text style={styles.numbert}>{item?.number}</Text>
              </View>
              <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10}}>
                <Text style={[styles.desc, {width: Platform.OS === 'android' ? '85%' : '80%'}]}>{item?.desc}</Text>
                <Image source={item?.img} style={styles.image} />
              </View>
            </View>
          )}
          keyExtractor={item => item.id.toString()}
          ItemSeparatorComponent={() => <View style={{paddingHorizontal: 10}} />}
          ListFooterComponent={() => <View style={{marginHorizontal: 20}} />}
        />
      )}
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
    height: 94,
  },
  dropdownContainer: {
    flex: 1, // Allows dropdown to align right
    alignItems: 'flex-end',
  },
  dropdown: {
    width: 210,
    borderColor: 'gray',
    borderWidth: 0,
    borderRadius: 8,
    paddingHorizontal: 20,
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
    justifyContent: 'space-between', // Ensures left & right alignment
    width: '90%',
    alignSelf: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
});
