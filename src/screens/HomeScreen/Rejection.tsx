import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Color } from '../../utils/colors';
import { Img } from '../../utils/ImagePath'; // Ensure your images are in this file
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import PrimaryBtn from '../../components/PrimaryBtn'

import TransactionCard from '../../components/TransactionCard';


const Rejection = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      <LinearGradient colors={['#010101', '#484848']} style={styles.linearGradient}>
        <View style={[styles.header, { paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40 }]}>
          <TouchableOpacity style={{ marginHorizontal: 15 }} onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Rejection</Text>
          </View>
        </View>
      </LinearGradient>
      <View style={styles.containers}>

      <Text style={styles.name} >Reason of rejection</Text>
                              <TextInput 
                              style={styles.input} 
                              placeholder="Description/Reasons of Leave request"
                              numberOfLines={7}
                              multiline={true}
                              />
                    </View>  
                    <View style={{ position: "absolute", bottom: 30, width: "100%", alignItems: "center" }}>
                <PrimaryBtn
                    txt="Send"
                    destination=""
                    clr={Color.white}
                    bgcolor={Color.primary}
                   
                />
            </View>        
    </View>
  );
};

export default Rejection;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containers: {
    padding: 20
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black
},
input: {
    borderWidth: 1,
    borderColor: Color.blacklow,
    borderRadius: 8,
    fontFamily: FontText.light,
    padding: 10,
    marginTop: 3,
    textAlignVertical: 'top', 
    backgroundColor: Color.white,
    paddingTop: 10, 
    height: 328,  
}
,
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 120 : 120,
  },
  menu: {
    width: 24,
    height: 24,
    resizeMode: "contain",
    tintColor: Color.white
},
leadTxt: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#F1F1F1'
}, 
overView: {
  fontFamily: FontText.medium,
  fontSize: 14,
  fontWeight: "500",
  lineHeight: 20
},
today: {
  fontFamily: FontText.light,
  fontSize: 10,
  fontWeight: "400",
  lineHeight: 20,
  color: Color.black
},
collapseImg: {
  width: 16,
  height: 16,
  resizeMode: "contain"
},
});
