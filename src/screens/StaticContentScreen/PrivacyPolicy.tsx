import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import HeaderWithArrow from '../../components/HeaderWithArrow';
import {Color} from '../../utils/colors';
import Aligntext from '../../components/Aligntext';
import {FontText} from '../../utils/CustomFont';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {getPrivacy, getStaticContent} from '../../redux/static.slice';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../redux/store';

const PrivacyPolicy = () => {
  const insets = useSafeAreaInsets();

  const dispatch = useDispatch<AppDispatch>();

  React.useEffect(() => {
    getprivacy();
  }, []);

  const staticContentData = useSelector(
    (state: RootState) => state.staticContent.privacy,
  );

  console.log('staticContentData', staticContentData);

  const getprivacy = async () => {
    try {
      await dispatch(getPrivacy()).unwrap();
    } catch (err) {
      console.log('Error fetching static content:', err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderWithArrow title={'Privacy Policy'} />
      <StatusBar barStyle={'dark-content'} translucent={true} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          {staticContentData?.data?.length > 0 ? (
            <>
              <Text style={styles.heading}>
                {staticContentData.data?.[0]?.title || 'Privacy Policy'}
              </Text>
              <Text style={styles.text}>
                {staticContentData.data?.[0]?.description ||
                  'No description available'}
              </Text>
            </>
          ) : (
            <Text style={styles.text}>Loading privacy policy...</Text>
          )}

    
        </View>
        <View style={styles.section}>
          <Text style={styles.heading}>2. Information We Collect</Text>
          <View style={{paddingHorizontal: 10}}>
            <Aligntext
              detailtxt={
                'Personal Information When you register or book a room, we may  collect personal information such as your name, contact details identification documents, and payment information'
              }
            />

            <Aligntext
              detailtxt={
                'Usage Data We may collect information about how you access and use our website and services, including your IP address, browser type  and pages visited'
              }
            />
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.heading}>3. How We Use Your Information</Text>
          <View style={{paddingHorizontal: 12}}>
            <Aligntext
              detailtxt={
                'We may use your information for the following purposes:'
              }
            />
          </View>
          <View style={{paddingHorizontal: 28}}>
            <Aligntext
              detailtxt={
                'Booking and Reservations: To process and manage your bookings.'
              }
            />
            <Aligntext
              detailtxt={
                'Communication: To send you confirmation details, updates, and important information related to your stay.'
              }
            />
            <Aligntext
              detailtxt={
                'Customer Support: To respond to your inquiries and provide assistance.'
              }
            />
            <Aligntext
              detailtxt={
                'Marketing: To send you promotional materials, if you have opted in to receive them.'
              }
            />
          </View>
        </View>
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
