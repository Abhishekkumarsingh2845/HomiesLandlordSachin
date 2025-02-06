import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View, Platform, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Img } from '../../utils/ImagePath';
import { FontText } from '../../utils/CustomFont';
import { Color } from '../../utils/colors';
import Requestcard from '../../components/RequestCard';
import ListingCard from '../../components/ListingCard';

// Define your tabs
const Complaints = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  // State to track the selected tab
  const [selectedTab, setSelectedTab] = useState('Complaints'); // Default to 'Complaints'

  // Function to handle tab change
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
      <LinearGradient colors={['#010101', '#484848']} style={styles.linearGradient}>
        <View style={[styles.header, { paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40 }]}>
          <TouchableOpacity style={{ marginHorizontal: 15 }} 
onPress={() =>
  navigation.navigate('HomeTabNavigator', {screen: 'Home'})
}>            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Complaints</Text>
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
                selectedTab === 'Complaints' && { color: '#FFB83A' }, // Change color to yellow when selected
              ]}
            >
              Request
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => handleTabChange('ResolvedComplaints')} // Change tab to 'ResolvedComplaints'
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === 'ResolvedComplaints' && { color: '#FFB83A' }, // Change color to yellow when selected
              ]}
            >
              Listing
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Conditionally render Requestcard or ListingCard based on selected tab */}
      {selectedTab === 'Complaints' ? (
        <Requestcard /> // Render Requestcard with specific style for top corners
      ) : (
        <ListingCard /> 
      )}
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
    height: Platform.OS === 'android' ? 185 : 180, // Adjust the height to fit header and tabs
    justifyContent: 'space-between', // Ensure elements are spaced correctly within the gradient
    paddingBottom: 10, // Add padding to ensure tabs have space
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
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center', // Center the tabs horizontally
    paddingVertical: 10,
    backgroundColor: 'transparent', // Ensure background is transparent for gradient effect
  },
  tab: {
    paddingVertical: 10,
    marginHorizontal: 30, // Increased horizontal space between tabs
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily:FontText.medium,
    color: '#F1F1F1', // Default color for unselected tab
  },
  requestCard: {
    borderTopLeftRadius: 12, // Top-left rounded corners
    borderTopRightRadius: 12, // Top-right rounded corners
    overflow: 'hidden', // Ensure content doesn't overflow the rounded corners
    marginTop: 15, // Optional: Add margin to give space between tabs and card
  },
});

export default Complaints;
