import {StyleSheet, Text, View, ScrollView, StatusBar, SafeAreaView} from 'react-native';
import React from 'react';

import Aligntext from '../../components/Aligntext';
import { FontText } from '../../utils/CustomFont';
import { Color } from '../../utils/colors';
import HeaderWithArrow from '../../components/HeaderWithArrow';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { getTerm } from '../../redux/static.slice';

const Terms = () => {
    const insets = useSafeAreaInsets();

    const dispatch = useDispatch<AppDispatch>();

    React.useEffect(() => {
      getprivacy();
    }, [])

      const staticContentData = useSelector((state : RootState) => state.staticContent.terms);
    
    console.log('staticContentData', staticContentData);  


    const getprivacy = async () => {
      try {
        await dispatch(getTerm()).unwrap();
      } catch (err) {
        console.log('Error fetching static content:', err);
      }  
    }
  return (
    <SafeAreaView style={[styles.container,{paddingTop:insets.top }]}>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      <HeaderWithArrow title="Terms & Conditions" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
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
          {/* 
          <Text style={styles.text}>
            • Cancellations made after this period may incur a cancellation fee.
          </Text> */}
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
        </View>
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
    paddingHorizontal:15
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