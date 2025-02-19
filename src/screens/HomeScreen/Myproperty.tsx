import React, {useEffect, useState} from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  Image,
  TextInput,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Img} from '../../utils/ImagePath';
import {FontText} from '../../utils/CustomFont';
import {Color} from '../../utils/colors';
import RentedCard from '../../components/RentedCard';
import LeaveRequestCard from '../../components/LeaveRequestCard';
import {getMyPropertyLeaveRequest} from '../../redux/property.slice/networks';

// Define your tabs
const Myproperty = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  // State to track the selected tab
  const [selectedTab, setSelectedTab] = useState('Complaints'); // Default to 'Complaints'
  const [searchQuery, setSearchQuery] = useState('');
  const [data, setData] = useState([]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const search = searchQuery;

  //     const response = await getMyPropertyLeaveRequest(
  //       search
  //     );
  //     if (response.status === 200) {
  //       setData(response.response || []);
  //     } else {
  //       console.error('Failed to fetch data:', response.message);
  //     }
  //   };

  //   fetchData();
  // }, [selectedTab, searchQuery]); // Trigger on tab change or search query change

  const handleTabChange = (tab: string) => {
    setSelectedTab(tab);
  };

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
            style={{marginHorizontal: 15}}
            onPress={() =>
              navigation.navigate('HomeTabNavigator', {screen: 'Home'})
            }>
            {' '}
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxts}>My property</Text>
          </View>
        </View>

        <View style={{marginTop: 25}}>
          <TextInput
            style={styles.input}
            placeholder="Search"
            value={searchQuery}
            onChangeText={(text)=>setSearchQuery(text)}
          />
          <View style={styles.absView}>
            <Image
              source={Img.search}
              style={{width: 24, height: 24, resizeMode: 'contain'}}
            />
          </View>
          <View style={styles.filtView}>
            <Image
              source={Img.filter}
              style={{width: 24, height: 24, resizeMode: 'contain'}}
            />
          </View>
        </View>

        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => handleTabChange('Complaints')} // Change tab to 'Complaints'
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === 'Complaints' && {color: '#FFB83A'},
              ]}>
              Leave Request
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => handleTabChange('ResolvedComplaints')} // Change tab to 'ResolvedComplaints'
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === 'ResolvedComplaints' && {color: '#FFB83A'}, // Change color to yellow when selected
              ]}>
              Rented
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
      <View style={styles.card}></View>
      {selectedTab === 'Complaints' ? (
          <LeaveRequestCard searchQuery={searchQuery} /> // Pass data as prop to LeaveRequestCard
        ) : (
          <RentedCard searchQuery={searchQuery} /> // Pass data as prop to RentedCard
      )}
      {/* Add the Card below the LinearGradient */}
    </View>
  );
};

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
    height: Platform.OS === 'android' ? 285 : 270, // Adjust the height to fit header and tabs
    justifyContent: 'space-between', // Ensure elements are spaced correctly within the gradient
    paddingBottom: 30, // Add padding to ensure tabs have space
  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: Color.white,
  },
  leadTxts: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#F1F1F1',
  },
  leadTxt: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center', // Center the tabs horizontally
    paddingVertical: 10,
    backgroundColor: 'transparent', // Ensure background is transparent for gradient effect
  },
  tab: {
    paddingVertical: 10,
    marginHorizontal: 30,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FontText.medium,
    color: '#F1F1F1', // Default color for unselected tab
  },
  requestCard: {
    borderTopLeftRadius: 12, // Top-left rounded corners
    borderTopRightRadius: 12, // Top-right rounded corners
    overflow: 'hidden', // Ensure content doesn't overflow the rounded corners
    marginTop: 15, // Optional: Add margin to give space between tabs and card
  },
  row: {
    flexDirection: 'row', // Align items horizontally
    alignItems: 'center', // Align text and icon vertically centered
    justifyContent: 'space-between', // Add space between text and icon
    marginTop: 20, // Adjust the margin for spacing
    marginHorizontal: 15, // Add some horizontal padding
  },
  textView: {
    flex: 1, // Allow text to take up available space
  },
  iconView: {
    justifyContent: 'center', // Center the icon vertically
    alignItems: 'center', // Center the icon horizontally
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  // Updated card styles with margin -30
  cardContainer: {
    marginTop: -30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 12, // Rounded top-left corner
    borderTopRightRadius: 12, // Rounded top-right corner
    padding: 15,
    marginTop: -30,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    width: '90%',
    paddingVertical: 20,
    alignSelf: 'center',
    backgroundColor: Color.white,
    borderRadius: 12,
    fontSize: 14,
    fontFamily: FontText.regular,
    fontWeight: '400',
    letterSpacing: 0.2,
    paddingLeft: 40,
  },
  absView: {
    position: 'absolute',
    left: 30,
    top: 18,
  },
  filtView: {
    position: 'absolute',
    right: 30,
    top: 18,
  },
});

export default Myproperty;
