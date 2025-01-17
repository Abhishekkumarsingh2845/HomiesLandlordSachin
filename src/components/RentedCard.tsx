import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Color } from '../utils/colors'
import { Img } from '../utils/ImagePath'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FontText } from '../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'

const RentedCard = () => {
    const insets = useSafeAreaInsets();

    const data = [
        {
            id: 1,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            hotel:"Asteria Hostel",
            person:'Id:9776543'
        },
        {
            id: 1,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            hotel:"Asteria Hostel",
            person:'Id:9776543'
        },
        {
            id: 1,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            hotel:"Asteria Hostel",
            person:'Id:9776543'
        },
        {
            id: 1,
            name: 'Daniela Chikitani',
            phone: '+463 634 6774',
            email: 'daniela@gmail.com',
            img: Img.leadUser,
            hotel:"Asteria Hostel",
            person:'Id:9776543'
        },
    ]

    const rendetItem = (item: any) => {
        return (
            <TouchableOpacity
                            style={styles.itemContainer}
                            onPress={() => navigation.navigate('PropertyLeaveRequest', { user: item })}
                        >                <View>
                    <View style={{ flexDirection: "row", paddingHorizontal: 10 }}>
                        <Image source={item?.img} style={styles.img} />
                                       <View>
                       
                       
                                           
                                         <View style={{marginLeft:15, flexDirection: 'row', width: '88%'}}>
                                             <Text style={styles.name}>{item?.name}</Text>
                                           <View style={{marginLeft: 'auto'}}>
                                             <Image source={Img.dot} style={styles.image} />
                                           </View>
                                         </View>
                       
                       
                       
                       
                                         <View
                                           style={{
                                             flexDirection: 'row',
                                             alignItems: 'center',
                                             width: '80%',
                                             justifyContent:'space-between',
                                             marginVertical: 3,
                                             marginLeft:10
                                             
                                            
                                           }}>
                                           <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                             <Image
                                               source={Img.call}
                                               style={[styles.callImg, {tintColor: Color.black}]}
                                             />
                                             <Text style={styles.phone}>{item?.phone}</Text>
                                           </View>
                                           <View style={{}}>
                                             <View
                                               style={{flexDirection: 'row', alignItems: 'center'}}>
                                               <Image
                                                 source={Img.email}
                                                 style={[styles.callImg, {tintColor: Color.black}]}
                                               />
                                               <Text style={styles.phone}>{item?.email}</Text>
                                             </View>
                                           </View>
                                         </View>
                       
                                        
                                           
 
                   <View
                     style={{
                       flexDirection: 'row',
                       alignItems: 'center',
                       width: '80%',
                       justifyContent:"space-between",
                       marginVertical: 3,
                       marginLeft:15,
                      
                     }}>
                     <View style={{flexDirection: 'row', alignItems: 'center' ,width:"50%"}}>
                       <Image
                         source={Img.hotel}
                         style={[styles.hotel, {tintColor: Color.black}]}
                       />
                       <Text style={[styles.phone,{marginStart:5},{justifyContent:"center"}]}>{item?.hotel}</Text>
                     </View>
                       <View
                         style={{flexDirection: 'row', alignItems: 'center',width:"50%"}}>
                         <Image source={Img.type} style={styles.person} />
                         <Text style={[styles.phone,{marginStart:5}]}>{item?.person}</Text>
                       </View>
                   </View>
 <View style={styles.containers}>
      <View style={styles.row}>
        <View style={styles.greenCircle} />
        <Text style={styles.text}>Accept</Text>
      </View>
    </View>                            
                            </View>
                        </View>

                    </View>

                </TouchableOpacity>

        )
    }
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={'transparent'}
                barStyle={'light-content'}
                translucent={true}
            />
            <FlatList
                contentContainerStyle={{ marginHorizontal: 20, marginTop: 20 }}
                showsVerticalScrollIndicator={false}
                data={data}
                renderItem={({ item }) => rendetItem(item)}
                keyExtractor={(item) => item.id?.toString()}
                ItemSeparatorComponent={() => <View style={{
                    paddingVertical
                        : 13
                }} />}
            />
        </View>
    )
}

export default RentedCard

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Color.white
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        // flex: 1,
        height: Platform.OS === 'android' ? 85 : 105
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
    setting: {
        width: 20,
        height: 20,
        resizeMode: "contain"
    },
    img: {
        width: 53,
        height: 56,
        resizeMode: "contain"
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
    callImg: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    },
    callImgs: {
        width: 16,
        height: 16,
        resizeMode: "contain"
    },
    phone: {
        fontSize: 10,
        fontWeight: '400',
        fontFamily: FontText.light,
        lineHeight: 12,
        color: '#737373'
    },

    emailImg: {
        width: 24,
        height: 24,
        resizeMode: "contain"
    },
    hotelImg: {
        width: 15,
        height: 15,
        resizeMode: "contain"
    },
    hotelText: {
        fontSize: 10,
        fontWeight: '500',
        fontFamily: FontText.medium,
        // lineHeight: 12,
        color: Color.plctxtinpt
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center', // Centers items vertically
      },
      containers: {
        flex: 1,
        marginStart:20
      },
      text: {
        fontSize: 16,
        color: 'green',
        marginTop: 10, // Add some spacing before the circle
    marginStart:4,
        alignItems: 'center', // Centers items vertically
    
      },
      greenCircle: {
        width: 10,
        height: 10,
        borderRadius: 5,
        flexDirection: 'row', 
        backgroundColor: 'green',
        marginTop: 10, // Add some spacing before the circle
      },
      hotel: {
        width: 14,
        height: 14,
        resizeMode: "contain"
      },
      person: {
        width: 16,
        height: 16,
        resizeMode: "contain"
      }
    
})