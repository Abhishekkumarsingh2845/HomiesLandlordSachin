import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    SafeAreaView,
    StatusBar,
  } from 'react-native';
  import { useDispatch, useSelector, } from 'react-redux';
  import React, {useState } from 'react';

import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';
import HeaderWithArrow from '../components/HeaderWithArrow';
import { getStaticContent } from '../redux/static.slice';
import { AppDispatch, RootState } from '../redux/store';
  const [loading, setloading] = useState<boolean>(false);



  const AboutUs = () => {

    const dispatch = useDispatch<AppDispatch>();

    React.useEffect(() => {
        getAboutUs();
    }, [])

    const staticContentData = useSelector((state: RootState) => state.staticContent);
    console.log('staticContentData', staticContentData);  


    const getAboutUs = async () => {
      try {

        await dispatch(getStaticContent()).unwrap();
      } catch (err) {
        console.log('Error fetching static content:', err);
      }      
  }

    return (
      <View style={styles.container}>
        <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
        <HeaderWithArrow title="About Us" />
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.section}>
          <View style={styles.section}>
          {staticContentData?.aboutUs ? (
            <Text style={styles.text}>{staticContentData.description}</Text>
          ) : (
            <Text style={styles.text}>No content available</Text>
          )}
        </View>
           
          </View>
        </ScrollView>
      </View>
    );
  };
  
  export default AboutUs;
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
    //   paddingHorizontal: 20,
    },
    content: {
      paddingHorizontal:18,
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