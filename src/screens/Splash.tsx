import { Image, StyleSheet, View } from 'react-native';
import React, { useEffect } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Img } from '../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import { deviceHeight, deviceWidth } from '../utils/utli';

// Define the navigation prop type for the Splash screen
type SplashScreenNavigationProp = NativeStackNavigationProp<
  { Intro: undefined }, // The target screen you're navigating to
  'Splash'
>;

const Splash: React.FC = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Intro');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (

    <LinearGradient colors={['rgba(1, 1, 1, 1)', 'rgba(72, 72, 72, 1)']}
      style={styles.linearGradient}>
      <Image
        source={Img.splashscr}
        style={styles.imgStyle}
      />
    </LinearGradient>


  );
};

export default Splash;

const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  imgStyle: {
    width: 301.25,
    height: 85.7,
    resizeMode: "cover"
  },
});
