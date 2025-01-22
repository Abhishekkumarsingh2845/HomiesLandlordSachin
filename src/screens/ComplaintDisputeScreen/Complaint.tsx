import { FlatList, Image, ImageBackground, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Color } from '../../utils/colors'
import { Img } from '../../utils/ImagePath'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import LinearGradient from 'react-native-linear-gradient'
import Cards from '../../components/Cards'
import { FontText } from '../../utils/CustomFont'
import RecentCard from '../../components/RecentCard'
import Header from '../../components/Header'
const Complaint = () => {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={'transparent'}
                barStyle={'light-content'}
                translucent={true}
            />
            {/* <LinearGradient colors={['#010101', '#484848']}
              style={styles.linearGradient}>
              <View style={[styles.header, {
                  paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top
                      + 40
              }]}>
                  <View style={{ marginHorizontal: 15 }}>
                      <Image
                          source={Img.menu}
                          style={styles.menu}
                      />
                  </View>
                  <View>
                      <Image
                          source={Img.splashscr}
                          style={styles.splash}
                      />
                  </View>
                  <View style={{ marginLeft: "auto" }}>
                      <Image
                          source={Img.bell}
                          style={styles.splash}
                      />
                  </View>
              </View>


          </LinearGradient> */}

            <Header />
            <ScrollView>
                <View style={{ marginTop: 20 }}>
                    <Cards />
                </View>

                <View style={{ marginHorizontal: 18, marginTop: 25, marginBottom: 15 }}>
                    <Text style={styles.overView}>Recent Complaints</Text>
                </View>
                <RecentCard />
            </ScrollView>

        </View>
    )
}

export default Complaint

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Color.white
    },
    bgImage: {
        width: '100%',
        height: 151,
        alignSelf: "center"
    },
    menu: {
        width: 24,
        height: 24,
        resizeMode: "contain"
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
        // flex: 1,
        height: 130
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
    subContent: {
        backgroundColor: '#FFCF9D1A',
        borderColor: '#FF945780',
        borderWidth: 1,
        borderRadius: 8,
        width: 144,
        height: 94,
    },
    numbert: {
        fontFamily: FontText.medium,
        fontSize: 20,
        fontWeight: "500",
        color: '#0094FD'
    },
    desc: {
        fontFamily: FontText.regular,
        fontSize: 12,
        fontWeight: "400",
        color: '#000',
        lineHeight: 18
    },
    image: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    }
});
