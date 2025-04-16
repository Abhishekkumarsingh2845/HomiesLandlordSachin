import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useState } from 'react';
import HeaderWithArrow from '../../components/HeaderWithArrow';
import { Color } from '../../utils/colors';
import Aligntext from '../../components/Aligntext';
import { FontText } from '../../utils/CustomFont';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getPrivacy, getStaticContent } from '../../redux/static.slice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import RenderHTML from 'react-native-render-html';

const PrivacyPolicy = () => {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const [staticContentData, setStaticContentData] = React.useState<any>(null);

  React.useEffect(() => {
    getprivacy();
  }, []);


  const getprivacy = async () => {
    try {
      const res = await dispatch(getPrivacy()).unwrap();
      // console.log('ressss',JSON.stringify(res?.response?.data[0]?.description));
      setStaticContentData(res?.response?.data[0]?.description)
    } catch (err) {
      console.log('Error fetching static content:', err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderWithArrow title={'Privacy Policy'} />
      <StatusBar barStyle={'dark-content'} translucent={true} />
      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <View style={{ justifyContent: 'center' }}>
            <ActivityIndicator
              size={'large'}
              color={Color.primary}
              style={{ alignSelf: 'center', justifyContent: 'center', flex: 1, alignItems: 'center' }}
            />
          </View>
        ) : (
          <RenderHTML
            source={{ html: staticContentData }}
            systemFonts={['CormorantGaramond-Regular']}
            ignoredStyles={['fontFamily', 'color', 'fontSize']}
            tagsStyles={{
              // p: {
              //   ...FontText.regular,
              //   ...styles.text,
              // },
              p: {
                ...FontText.regular,
                ...styles.text,
                // Force styles if needed
                fontFamily: 'CormorantGaramond-Regular !important',
                color: '#000000 !important', // Example color
                fontSize: 14,
                padding: 0
              },
            }}
          />
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  content: {
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  section: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 14,
    fontFamily: FontText.bold,
    lineHeight: 22,
    color: Color.black,
    paddingLeft: 5,
  },
  subHeading: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
  },
  text: {
    paddingHorizontal: 5,
    fontSize: 12,
    lineHeight: 22,
    fontFamily: FontText.light,
    color: '#7D7D7D',
  },
  bulletPoint: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    marginTop: 5,
  },
});
