import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Img} from '../utils/ImagePath';
import {useDispatch, useSelector} from 'react-redux';
import {getProfile} from '../redux/profile.slice';
import {AppDispatch, RootState} from '../redux/store';
import { FocusAwareStatusBar } from '../utils/FocusAwareStatusBar';
import { getLandLordProfile } from '../redux/static.slice/networks';

const Header = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch<AppDispatch>();
  const profiles = useSelector((state: RootState) => state.profile.userProfile);
 const userId = useSelector((state: RootState) => state.user.userId);
      const landLordId = useSelector((state: RootState) => state.user.userId);
  const [profileData, setProfileData] = useState<any>(null);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      profile();
    });

    return unsubscribe;
  }, [navigation]);

  const profile = async () => {
    try {
      const res = await dispatch(getProfile({
        landLordId : userId
      })).unwrap();
      console.log('', JSON.stringify(res));
    } catch (err) {
      console.log('Error fetching static content:', err);
    }
  };

  const handleMenuPress = () => {
    if (navigation.openDrawer) {
      navigation.openDrawer();
    } else {
      console.log('openDrawer is not available');
    }
  };
 
  
  return (
    <LinearGradient
      colors={['#010101', '#484848']}
      style={styles.linearGradient}>
      <FocusAwareStatusBar barStyle={'light-content'}/>
      <View
        style={[
          styles.header,
          {
            paddingTop:
              Platform.OS === 'ios' ? insets.top + 20 : insets.top,
          },
        ]}>
        <TouchableOpacity hitSlop={{ top: 20, bottom: 20, left: 30, right: 30 }} 
          style={{marginHorizontal: 15}}
          onPress={() => handleMenuPress()}>
          <Image source={Img.menu} style={styles.menu} />
        </TouchableOpacity>
        <View>
          <Image
            source={require('../assets/Icons/homieLogo.png')}
            // source={Img.splashscr}
            style={styles.logoImg}
          />
        </View>
        <View style={{marginLeft: 'auto'}}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('HomeNavigator', {
                screen: 'Notification',
              })
            }>
            <Image source={Img.bell} style={styles.splash} />
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
};

export default Header;

const styles = StyleSheet.create({
  menu: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom:20
  },
  splash: {
    width: 75.77,
    height: 24.37,
    resizeMode: 'contain',
  },
  linearGradient: {
    // flex: 1,
    // height: 110,
  },
  logoImg: {
    width: 75.77,
    height: 24.37,
    resizeMode: 'contain',
    // opacity:1
  },
});
