import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Color } from '../../utils/colors'
import { Img } from '../../utils/ImagePath'
import LinearGradient from 'react-native-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FontText } from '../../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'
import PrimaryBtn from '../../components/PrimaryBtn'
import HomeNavigator from '../../navigations/HomeNavigator'

const UserDetails = () => {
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
          paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40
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
            <Text style={styles.leadTxt}>User Details</Text>
          </View>
        </View>
      </LinearGradient>
      <View style={styles.userDetail}>
        <Image
          source={Img.userImage}
          style={styles.user}
        />
      </View>
      <View>
        <Text style={styles.Daniela}>Daniela Chikitani</Text>
      </View>
      <View style={styles.subContent}>
        <View>
          <Text style={styles.email}>Jack@gmail.com</Text>
        </View>
        <View style={{ paddingHorizontal: 8 }}>
          <Image
            source={Img.circle}
            style={styles.circleImg}
          />
        </View>
        <View>
          <Text style={styles.email}>+9175400493</Text>
        </View>
      </View>
      <View style={styles.borderView} />
      <View style={{marginHorizontal:25,marginTop:40,marginBottom:8}}>
        <Text style={styles.doc}>Documents</Text>
      </View>
      <View>
        
      </View>
    </View>
  )
}

export default UserDetails

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 160 : 180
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
  img: {
    width: 61,
    height: 63,
    resizeMode: "cover"
  },
  itemContainer: {
    width: '100%',
    alignSelf: "center",
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    backgroundColor: Color.white,
    paddingVertical: 20,
    boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)'
  },
  nameRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between"
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black
  },
  image: {
    width: 16,
    height: 15,
    resizeMode: "contain",
    tintColor: '#101010'
  },
  row: {
    flexDirection: "row",
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 2
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    width: '50%' // Take half of the available width
  },
  callImg: {
    width: 16,
    height: 16,
    resizeMode: "contain"
  },
  emailImg: {
    width: 24,
    height: 24,
    resizeMode: "contain"
  },
  phone: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: FontText.light,
    lineHeight: 12,
    color: '#000',
    // marginLeft: 5
  },
  location: {
    width: 15,
    height: 15,
    resizeMode: "contain",
    tintColor: Color.black
  },
  imgContainer: {
    width: 53,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center'
  },
  textContainer: {
    flex: 1,
    paddingLeft: 15,
    justifyContent: 'space-between'
  },
  input: {
    width: '90%',
    paddingVertical: 20,
    alignSelf: "center",
    backgroundColor: Color.white,
    borderRadius: 12,
    fontSize: 14,
    fontFamily: FontText.regular,
    fontWeight: '400',
    letterSpacing: 0.2,
    paddingLeft: 40
  },
  absView: {
    position: "absolute",
    left: 30,
    top: 18
  },
  filtView: {
    position: "absolute",
    right: 30,
    top: 18
  },
  user: {
    width: 141,
    height: 141,
    resizeMode: "cover",
    borderRadius: 90,
    borderColor: Color.white,
    borderWidth: 6,
  },
  userDetail: {
    alignSelf: "center",
    marginTop: -70
  },
  Daniela: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '600',
    color: Color.black,
    textAlign: 'center',
    paddingVertical: 10
  },
  email: {
    fontSize: 14,
    fontFamily: FontText.light,
    fontWeight: '400',
    color: '#7D7D7D',
    lineHeight: 18
  },
  circleImg: {
    width: 4,
    height: 4,
    resizeMode: "contain"
  },
  subContent: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center"
  },
  borderView: {
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
    marginHorizontal: 20,
    paddingTop: 25
  },
  doc: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.black,
    lineHeight: 20
  }
})
