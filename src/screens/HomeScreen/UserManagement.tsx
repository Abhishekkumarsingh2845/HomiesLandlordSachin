import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Color } from '../../utils/colors'
import { Img } from '../../utils/ImagePath'
import LinearGradient from 'react-native-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FontText } from '../../utils/CustomFont'
import { useNavigation } from '@react-navigation/native'
import PrimaryBtn from '../../components/PrimaryBtn'
import HomeNavigator from '../../navigations/HomeNavigator'
import { getPropertyList } from '../../redux/property.slice/networks'

const UserManagement = () => {
    const insets = useSafeAreaInsets();
      const [leadRequests, setLeadRequests] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);
      const [searchQuery, setSearchQuery] = useState(""); // Track search query
      const [filteredData, setFilteredData] = useState([]); // Filtered data based on search
  
    
      useEffect(() => {
        const fetchPropertyList = async () => {
          try {
            const response = await getPropertyList();
            console.log('API Response:', response); // Log the full response
            if (response?.response) {
              setLeadRequests(response.response);
              console.log("getProperty",response.response)
            } else {
              setError('Invalid response structure');
            }
            setLoading(false);
          } catch (err) {
            setError('Failed to fetch lead requests');
            setLoading(false);
          }
        };
      
        fetchPropertyList();
      }, []);
      
      useEffect(() => {
        if (searchQuery) {
            const filtered = leadRequests.filter(item => 
                item?.owner_name.toLowerCase().includes(searchQuery.toLowerCase()) // Search by property name or owner name
            );
            setFilteredData(filtered);
        } else {
            setFilteredData(leadRequests); 
        }
    }, [searchQuery, leadRequests]);



      const handleNavigation = () => {
        navigation.navigate('AddUserScreen');
      };

    const renderItem = ({item}) => {
        const propertyId = item?._id; // Extract propertyId
        const setProfileImg = item;
        console.log('image check1', setProfileImg);
        return (
            <TouchableOpacity style={styles.itemContainer}
                onPress={() => navigation.navigate('HomeNavigator', {
                    screen: 'PropertyUser',
                    params: { propertyId: item?._id }

                })}
            >
                <View style={{ flexDirection: 'row', paddingHorizontal: 15 }}>
                    <View style={styles.imgContainer}>
                        <Image
                            source={item?.img}
                            style={styles.img}
                        />
                        

                        
                    </View>
                    <View style={styles.textContainer}>
                        <View style={styles.nameRow}>
                  <Text style={styles.name}>{item?.owner_name}</Text>
                            <Image
                                source={Img.dot}
                                style={styles.image}
                            />
                        </View>
                        {/* First Row - Phone and Type */}
                        <View style={styles.row}>
                            <View style={[styles.rowItem, { width: '45%' }]}>
                                <Image
                                    source={Img.type}
                                    style={[styles.callImg, { marginRight: 5 }]}
                                />
                                <Text style={styles.phone}>{item?.property_name}</Text>
                            </View>
                            <View style={[styles.rowItem, { width: '52%' }]}>
                                <Image
                                    source={Img.email}
                                    style={[styles.emailImg, { tintColor: Color.black }]}
                                />

                             <Text style={styles.phone}>{item?.owner_name}</Text>


                            </View>
                        </View>
                        {/* Second Row - Phone and Location */}
                        <View style={styles.row}>
                            <View style={styles.rowItem}>
                                <Image
                                    source={Img.call}
                                    style={[styles.callImg, { tintColor: Color.black, marginRight: 5 }]}
                                />
                                <Text style={styles.phone}>{item?.owner_phone}</Text>
                            </View>
                            <View style={styles.rowItem}>
                                <Image
                                    source={Img.location}
                                    style={[styles.location, { marginRight: 5 }]}
                                />
                                <Text style={styles.phone}>{item?.address}</Text>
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
            <LinearGradient colors={['#010101', '#484848']}
                style={styles.linearGradient}>
                <View style={[styles.header, {
                    paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                          onPress={() =>
                            navigation.navigate('HomeTabNavigator', {screen: 'Home'})
                          }>
                        <Image
                            source={Img.goback}
                            style={styles.menu}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>User Management</Text>
                    </View>
                </View>
            </LinearGradient>



            <View style={{ marginTop: 25 }}>
                <TextInput
                    style={styles.input}
                    placeholder='Find Hostel'
                    value={searchQuery}
                    onChangeText={text => setSearchQuery(text)} 
                
                />
                <View style={styles.absView}>
                    <Image
                        source={Img.search}
                        style={{ width: 24, height: 24, resizeMode: "contain" }}
                    />
                </View>
                <View style={styles.filtView}>
                    <Image
                        source={Img.filter}
                        style={{ width: 24, height: 24, resizeMode: "contain" }}
                    />
                </View>
            </View>

                    <FlatList
                      contentContainerStyle={{marginHorizontal: 20, marginTop: 20}}
                      showsVerticalScrollIndicator={false}
                      data={leadRequests}
                      renderItem={renderItem}
                      keyExtractor={item => item._id?.toString()}
                      ItemSeparatorComponent={() => <View style={{paddingVertical: 13}} />}
                    />
                  
            <View style={{ position: "absolute", bottom: 20, width: "100%", alignItems: "center" }}>
                <PrimaryBtn
                    txt="Add Users"
                    // destination="AddUserScreen"
                    clr={Color.white}
                    bgcolor={Color.primary}
                    onPress={() => handleNavigation()}

                />
            </View>
        </View>
    )
}

export default UserManagement

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        height: Platform.OS === 'android' ? 105 : 110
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
    }
})
