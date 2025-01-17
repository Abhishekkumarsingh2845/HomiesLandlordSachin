import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Color } from '../../utils/colors';
import { Img } from '../../utils/ImagePath'; // Ensure your images are in this file
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import TransactionCard from '../../components/TransactionCard';


const Transaction = () => {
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
            <Text style={styles.leadTxt}>Transaction</Text>
          </View>
        </View>
      </LinearGradient>
      <View style={{ flexDirection: "row", alignItems: "center", width: "90%", alignSelf: "center", marginTop: 30, marginBottom: 10 }}>
        <View>
          <Text style={styles.overView}>Transaction List</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", marginLeft: "auto",backgroundColor:Color.white,borderRadius:17,paddingHorizontal:8,paddingVertical:5}}>
          <Image
            source={Img.cal}
            style={styles.collapseImg}
          />
          <Text style={[styles.today, { paddingHorizontal: 4 }]}>Today</Text>
          <Image
            source={Img.collapse}
            style={styles.collapseImg}
          />
        </View>
      </View>

      <TransactionCard />
    </View>
  );
};

export default Transaction;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
    fontFamily: FontText.regular,
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 16,
    color: Color.clr73
  },
  collapseImg: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    tintColor: Color.clr73
  },
});
