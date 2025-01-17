import { FlatList, Image, ImageBackground, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'
import { Color } from '../../utils/colors'
import { Img } from '../../utils/ImagePath'
import { useNavigation } from '@react-navigation/native'
import LinearGradient from 'react-native-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context';  // Ensure this is imported
import BillBoard from '../../components/BillBoard'

const Notification = () => {
   const insets = useSafeAreaInsets();
   const navigation = useNavigation();
 
  return (
      <View style={styles.container}>
          <StatusBar
              backgroundColor={'transparent'}
              barStyle={'light-content'}
              translucent={true}
          />
          <LinearGradient colors={['#010101', '#484848']}
                      style={styles.linearGradient}>
                      <View style={[styles.header, {
                          paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top
                              + 40
                      }]}>
                          <TouchableOpacity style={{ marginHorizontal: 15 }}
                              onPress={() => navigation.goBack()}
                          >
                              <Image
                                  source={Img.goback}
                                  style={styles.menu}
                              />
                          </TouchableOpacity>
                          <View>
                              <Text style={styles.leadTxt}>Notifications</Text>
                          </View>
                      </View>
                  </LinearGradient>
                  <BillBoard/>

                  
      </View>
  )
}

export default Notification

const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: Color.white
  },
  menu: {
      width: 24,
      height: 24,
      resizeMode: "contain",
      tintColor: Color.white
  },
  header: {
      flexDirection: "row",
      alignItems: "center",
  },
  splash: {
      width: 75.77,
      height: 24.37,
      resizeMode: "contain"
  },
  linearGradient: {
      height: 130
  },
  leadTxt: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 20,
    color: '#F1F1F1'
},
});
