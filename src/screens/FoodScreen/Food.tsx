import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { StatusBar } from 'react-native'; // Import StatusBar
import { Color } from '../../utils/colors';
import { Platform } from 'react-native';
import { FontText } from '../../utils/CustomFont'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Img } from '../../utils/ImagePath';
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import FoodCard from "../../components/FoodCard";
import TabLayouts from "../../components/TabLayouts";


const Food = () => {
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState('Complaints'); // Default to 'Complaints'

  const [selectedDay, setSelectedDay] = useState<string | null>(null);


  // Function to handle tab change
  const handleTabChange = (tab: string) => {
    setSelectedTab(tab);
  };
  const days = ['Mon', 'Tues', 'Wed', 'Thur', 'Fri', 'Sat','Sun',];

  return (

    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      <LinearGradient colors={['#010101', '#484848']}
        style={styles.linearGradient}>
        <View style={[styles.header, {
          paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top
            + 40
        }]}>
          <View style={{ marginHorizontal: 15 }}>
            <Image
              source={Img.menu}
              style={styles.menu}
            />
          </View>
          <View>
            <Image
              source={Img.splashscr}
              style={styles.splash}
            />
          </View>
          <View style={{ marginLeft: "auto" }}>
            <Image
              source={Img.bell}
              style={styles.splash}
            />
          </View>
        </View>

      </LinearGradient>
      <TabLayouts/>

      
      <View style={styles.containers}>
        <View style={styles.tabContainers}>
          <View style={styles.tabsBackground}> 
            {days.map((day, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.tabs,
                  selectedDay === day && styles.selectedTab, 
                ]}
                onPress={() => setSelectedDay(day)} 
              >
                <Text
                  style={[
                    styles.tabTexts,
                    selectedDay === day && styles.selectedTabText, 
                  ]}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
      <FoodCard />

      
    </View>


  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white
  },
  leadTxt: {
    fontFamily: FontText.medium,
    fontSize: 12,
    fontWeight: "500",
    padding: 16,
    marginTop: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: 117,
  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: "contain"
  },
  splashLogo: {
    width: 80,
    height: 40,
    resizeMode: "contain"
  },
  bellIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain"
  },
  card: {
    backgroundColor: "#484848",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    width: 370,
    height: 128,
    alignSelf: 'center',

  },
  cardTitle: {
    color: "#fff",
    fontFamily: FontText.bold,
    fontSize: 16,

    fontWeight: "bold",
  },
  cardSubtitle: {
    fontFamily: FontText.regular,
    color: Color.white,
    fontSize: 12,
    marginVertical: 2,
  },
  amount: {
    fontFamily: FontText.medium,
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
    marginVertical: 1,
  },
  splash: {
    width: 75.77,
    height: 24.37,
    resizeMode: "contain"
  },
  admissionText: {
    fontFamily: FontText.regular,
    color: "#fff",
    fontSize: 12,
    marginVertical: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginVertical: 8,
  },
  textContainer: {
    flex: 1,
  },
  buttonContainer: {
    alignSelf: 'center',  // This will center the card horizontally
    justifyContent: 'center',  // Centers the card vertically
  },
  payNowButton: {
    backgroundColor: "#257500",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  payNowText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  newCard: {
    backgroundColor: "#E7F9E2",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    width: 370,
    height: 96,
    justifyContent: 'center',

  },

  newCardRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    justifyContent: 'center',

  },
  iconImage: {
    width: 40,
    height: 40,
    resizeMode: "contain",
    marginRight: 16,
  },
  newCardTextContainer: {

  },
  newCardTitle: {
    fontFamily: FontText.regular,
    fontSize: 16,
    fontWeight: "bold",
    color: "#1a3d32",
  },
  newCardSubtitle: {
    fontSize: 14,
    fontFamily: FontText.regular,
    color: "#1a3d32",
    marginTop: 0,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  tab: {
    paddingVertical: 10,
    marginHorizontal: 30,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FontText.medium,
    color: '#F1F1F1',
  },
  selectedLine: {
    marginTop: 5,
    height: 4,
    backgroundColor: '#FFB83A',
  },
  unselectedLine: {
    marginTop: 5,
    height: 2,
marginHorizontal:20,    
    backgroundColor: '#F5F5F5', // Black line for unselected tab
  },



  containers: {
    
    marginHorizontal:20

  },
  tabContainers: {
  },
  tabsBackground: {
    backgroundColor: Color.primary, 
    borderRadius: 15,
    padding: 5,
    flexDirection: 'row',
  },
  tabs: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderRadius: 15,
    justifyContent: 'center',
  },
  selectedTab: {
    backgroundColor: 'white',
  },
  tabTexts: {
    fontSize: 16,
    color: Color.white,
  },
  selectedTabText: {
    color: Color.black, // Text color for the selected tab
  },
  selectedDayContainer: {
    marginTop: 20,
  },
  selectedDayText: {
    fontSize: 18,
    fontWeight: 'bold',
  },


});

export default Food;
