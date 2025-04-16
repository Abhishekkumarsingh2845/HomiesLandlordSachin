import { StyleSheet, Text, View, ScrollView, StatusBar, SafeAreaView, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';

import Aligntext from '../../components/Aligntext';
import { FontText } from '../../utils/CustomFont';
import { Color } from '../../utils/colors';
import HeaderWithArrow from '../../components/HeaderWithArrow';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { getTerm } from '../../redux/static.slice';
import RenderHTML from 'react-native-render-html';

const Terms = () => {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const [staticContentData, setStaticContentData] = React.useState<any>(null);

  React.useEffect(() => {
    getprivacy();
  }, [])


  const getprivacy = async () => {
    setLoading(true)
    try {
      const res = await dispatch(getTerm()).unwrap();
      //  console.log('ressss',JSON.stringify(res?.response?.data[0]?.description));
      setStaticContentData(res?.response?.data[0]?.description)

      setLoading(false);
    } catch (err) {
      console.log('Error fetching static content:', err);
      setLoading(false);
    }
  }
  return (
    <SafeAreaView style={[styles.container]}>
      <StatusBar  translucent={true}  barStyle={'dark-content'} />
      <HeaderWithArrow title="Terms & Conditions" />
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
        {/* <View style={styles.section}>
          {staticContentData?.data?.length > 0 ? (
            <>
              <Text style={styles.heading}>
                {staticContentData.data?.[0]?.title || 'Privacy Policy'}
              </Text>
              <Text style={styles.text}>
                {staticContentData.data?.[0]?.description || 'No description available'}
              </Text>
            </>
          ) : (
            <Text style={styles.text}>Loading privacy policy...</Text>
          )}

          <Text style={styles.heading}>1. Acceptance of Terms</Text>
          <Text style={styles.text}>
            By booking a room at Asteria hostel, you agree to these Terms and
            Conditions. If you do not agree, please do not use our services.
          </Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.heading}>2.Cancellation Policy</Text>
          <Aligntext
            detailtxt={
              'Cancellations must be made [insert cancellation notice period, e.g., 48 hours] prior to check-in for a full refund.'
            }
          />
   
          <Aligntext
            detailtxt={
              'Cancellations made after this period may incur a cancellation fee'
            }
          />
        </View>
        <View style={styles.section}>
          <Text style={styles.heading}>3. Termination of Stay</Text>

          <Aligntext
            detailtxt={
              "Management reserves the right to terminate a guest's stay if they violate any house rules or terms outlined herein"
            }
          />
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
};
export default Terms;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',

  },
  content: {
    paddingVertical: 10,
    paddingHorizontal: 15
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
  },
  bulletPoint: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    marginTop: 5,
  },
});