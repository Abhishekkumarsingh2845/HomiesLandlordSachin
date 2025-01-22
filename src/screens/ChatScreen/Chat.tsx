import React from "react";
import LinearGradient from 'react-native-linear-gradient';
import { StatusBar, Vibration } from 'react-native'; // Import StatusBar
import { Color } from '../../utils/colors';
import { FontText } from '../../utils/CustomFont';

import { Platform } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Img } from '../../utils/ImagePath';
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

import Groupcard from '../../components/Groupcard';
import Header from "../../components/Header";

const Chat = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      {/* <LinearGradient colors={['#010101', '#484848']}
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
          </LinearGradient> */}
      <Header />
      <View>
        <Text style={styles.title}>Group Chat</Text>

      </View>
      <Groupcard />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: 117, // Increased to allow more space for the header
  },
  title: {
    fontFamily: FontText.medium,
    fontSize: 14,
    color: '#000',
    padding: 15,
    justifyContent: 'center',

  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: "contain"
  },
  splashLogo: {
    width: 80,  // Adjusted for the logo's size
    height: 40,
    resizeMode: "contain"
  },
  bellIcon: {
    width: 24,  // Adjusted size
    height: 24,
    resizeMode: "contain"
  },
  card: {
    backgroundColor: "#1a3d32",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    marginTop: 20,

  },
  cardTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cardSubtitle: {
    color: "#fff",
    fontSize: 14,
    marginVertical: 4,
  },
  amount: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 8,
  },
  splash: {
    width: 75.77,
    height: 24.37,
    resizeMode: "contain"
  },
  admissionText: {
    color: "#fff",
    fontSize: 12,
    marginVertical: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start", // Align items to the top if needed
    marginVertical: 8,
  },
  textContainer: {
    flex: 1, // Ensure this takes up remaining space
  },
  buttonContainer: {
    justifyContent: "center", // Center button vertically
  },
  payNowButton: {
    backgroundColor: "#2ecc71",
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
});

export default Chat;
