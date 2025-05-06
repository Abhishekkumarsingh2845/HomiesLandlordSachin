import {
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    Platform,
    StatusBar,
    StyleSheet,
    Image,
    ScrollView,
  } from 'react-native';
  import React from 'react';
  import LinearGradient from 'react-native-linear-gradient';
  import { useSafeAreaInsets } from 'react-native-safe-area-context';
  import { Color } from '../../utils/colors';
  import { FontText } from '../../utils/CustomFont';
  import { useNavigation } from '@react-navigation/native';
  import { AppDispatch, RootState } from '../../redux/store';
  import { useDispatch, useSelector } from 'react-redux';
  import { Img } from '../../utils/ImagePath';
  import PrimaryBtn from '../../components/PrimaryBtn';
  import { deviceHeight } from '../../utils/utli';
  import Faquestion from '../../components/FaqQuestion';
  import { landLordFaq } from '../../redux/static.slice';
  
  const Faq = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const dispatch = useDispatch<AppDispatch>();
  
    React.useEffect(() => {
      getFAQ();
    }, []);
  
    const staticContentData = useSelector(
      (state: RootState) => state.staticContent.faq,
    );
  
    const getFAQ = async () => {
      try {
        await dispatch(landLordFaq()).unwrap();
      } catch (err) {
        console.log('Error fetching static content:', err);
      }
    };
  
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle={'dark-content'} translucent={true} />
  
        {/* Entire content needs to fill screen */}
        <View style={{ flex: 1 }}>
          <LinearGradient
            colors={['#010101', '#484848']}
            style={[
              styles.linearGradient,
              {
                paddingTop: Platform.OS === 'ios' ? insets.top + 10 : insets.top + 15,
              },
            ]}
          >
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() =>
                  navigation.navigate('HomeTabNavigator', { screen: 'Home' })
                }>
                <Image source={Img.goback} style={styles.menu} />
              </TouchableOpacity>
              <Text style={styles.leadTxt}>FAQs</Text>
            </View>
          </LinearGradient>
  
          <ScrollView
            style={styles.subcontainer}
            contentContainerStyle={styles.scrollContent}>
            {staticContentData?.data?.length > 0 ? (
              staticContentData.data.map((item, index) => (
                <Faquestion
                  key={item.id}
                  question={item.question}
                  answer={item.answer}
                  index={index}
                />
              ))
            ) : (
              <Text style={styles.noDataText}>No Data Found</Text>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  };
  
  export default Faq;
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F1F1F1',
    },
    linearGradient: {
      backgroundColor: '#010101',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingBottom: 15,
      paddingHorizontal: 15,
    },
    backBtn: {
      marginRight: 10,
    },
    menu: {
      width: 24,
      height: 24,
      resizeMode: 'contain',
      tintColor: Color.white,
    },
    leadTxt: {
      fontSize: 16,
      fontWeight: '700',
      fontFamily: FontText.medium,
      lineHeight: 20,
      color: '#F1F1F1',
    },
    subcontainer: {
      flex: 1,
      backgroundColor: '#F1F1F1',
    },
    scrollContent: {
      paddingHorizontal: 15,
      paddingBottom: 30,
    },
    noDataText: {
      textAlign: 'center',
      marginTop: deviceHeight / 2.5,
      color: '#666',
      fontSize: 16,
    },
  });
  