import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import React, { useState, useEffect } from 'react';

import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';
import HeaderWithArrow from '../components/HeaderWithArrow';
import { getStaticContent } from '../redux/static.slice';
import { AppDispatch, RootState } from '../redux/store';
import RenderHTML from 'react-native-render-html';
import { newStripHtmlTags } from '../utils/utli';

const AboutUs = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch static content on component mount
  useEffect(() => {
    getAboutUs();
  }, []);

  // Redux state selector to get static content data
  const staticContentData = useSelector(
    (state: RootState) => state.staticContent.staticContentData
  );

  // Function to dispatch getStaticContent
  const getAboutUs = async () => {
    setLoading(true); // Set loading to true while data is being fetched
    try {
      await dispatch(getStaticContent()).unwrap();
      setLoading(false);
    } catch (err) {
      console.log('Error fetching static content:', err);
    } finally {
      setLoading(false); // Set loading to false after data is fetched
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      <HeaderWithArrow title="About Us" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          {/* Check if static content data is available */}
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
              source={{ html: staticContentData?.data[0]?.description }}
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
            // <View>
            //   <Text style={styles.content}>{newStripHtmlTags(staticContentData?.data[0]?.description)}</Text>
            // </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutUs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingHorizontal: 18,
  },
  section: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 14,
    fontFamily: FontText.bold,
    marginBottom: 10,
    lineHeight: 22,
    color: Color.black,
  },
  subHeading: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
  },
  text: {
    fontSize: 12,
    lineHeight: 22,
    fontFamily: FontText.light,
    color: '#7D7D7D',
    marginVertical: 10,
  },
  bulletPoint: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    marginTop: 5,
  },
});
