import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View, BackHandler } from 'react-native';
import { Img } from '../../utils/ImagePath'; // Make sure this is where your tick image is stored
import { Color } from '../../utils/colors';
import { FontText } from '../../utils/CustomFont';

interface OtpVerifyProps {
  navigation: any; // Type the navigation prop if possible, e.g., using React Navigation types
}

const OtpVerify: React.FC<OtpVerifyProps> = ({ navigation }) => {
  useEffect(() => {
    // Handle back button press to exit app
    const backAction = () => {
      BackHandler.exitApp();
      return true; // Prevent default back action
    };

    // Add back button listener
    BackHandler.addEventListener('hardwareBackPress', backAction);

    // Reset navigation stack on mount (for when the user returns to this screen)
    navigation.reset({
      index: 0,  // Sets the active route to the first one
      routes: [
        {
          // @ts-ignore
          name: 'Home',  // Navigate to the Home screen
        },
      ],
    });

    const timer = setTimeout(() => {
      // Optionally navigate after a delay
      navigation.navigate('HomeTabNavigator', {
        screen: 'Home',
      });
    }, 1000); // Adjust the delay as needed

    // Cleanup listeners on unmount
    return () => {
      clearTimeout(timer);
      BackHandler.removeEventListener('hardwareBackPress', backAction);
    };
  }, [navigation]);

  return (
    <View style={styles.container}>
      {/* Tick Image in the center */}
      <Image source={Img.tick} style={styles.tickImage} />

      {/* OTP Verification Completed Message */}
      <Text style={styles.heading}>OTP Verification Completed!</Text>
      
      {/* Success Message */}
      <Text style={styles.subText}>Your mobile number is verified successfully!</Text>
    </View>
  );
};

export default OtpVerify;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center', // Center everything horizontally and vertically
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  tickImage: {
    width: 100, // Adjust the size of the tick image as needed
    height: 100,
    resizeMode: 'contain',
    marginBottom: 30, // Space between image and the text
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: Color.black,
    textAlign: 'center',
    marginBottom: 5,
    fontFamily: FontText.bold,
  },
  subText: {
    fontSize: 14,
    color: '#7D7D7D', // Light grey color for the description
    textAlign: 'center',
    fontWeight: '500',
    fontFamily: FontText.medium,
  },
});
