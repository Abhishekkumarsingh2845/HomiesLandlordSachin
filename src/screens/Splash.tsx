import { Animated, Easing, Image, SafeAreaView, StyleSheet, View } from 'react-native';
import React, { useEffect, useRef } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Img } from '../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import { deviceHeight, deviceWidth } from '../utils/utli';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import Video, { VideoRef } from 'react-native-video';

// Define the navigation prop type for the Splash screen
type SplashScreenNavigationProp = NativeStackNavigationProp<
  { Intro: undefined }, // The target screen you're navigating to
  'Splash'
>;

const Splash: React.FC = () => {
  const videoRef = useRef<VideoRef>(null);
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const token = useSelector((state: RootState) => state.user.token);

  const handleNavigation = () => {
    if (token) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'HomeTabNavigator', params: { screen: 'Home' } }],
      });

    } else {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Intro' }],
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Intro');
      handleNavigation();
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  const videoUrl = require('../assets/splashh.mp4')
  return (

    <SafeAreaView style={{ flex: 1, backgroundColor: "#010001" }}>
      <Video
        source={{ uri: videoUrl }}
        ref={videoRef}
        onError={(error: any) => console.log("Video error:", error)}
        style={styles.backgroundVideo}
        controls={false}
        repeat={false}
      />
    </SafeAreaView>
  );
};

export default Splash;

const styles = StyleSheet.create({
  backgroundVideo: {
    flex: 1
  },
});
