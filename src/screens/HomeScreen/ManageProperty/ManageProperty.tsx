import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Color } from '../../../utils/colors';
import LinearGradient from 'react-native-linear-gradient';
import { Img } from '../../../utils/ImagePath';
import { useNavigation } from '@react-navigation/native';
import { FontText } from '../../../utils/CustomFont';
import FindProperty from '../../../components/FindProperty';
import PrimaryBtn from '../../../components/PrimaryBtn';
import { useDispatch, useSelector } from 'react-redux';
import { landlordProperty } from '../../../redux/CreateProperty.slice';
import { AppDispatch, RootState } from '../../../redux/store';
import { deviceHeight, renderLoader } from '../../../utils/utli';

const ManageProperty = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const dispatch = useDispatch<AppDispatch>();
    const propData = useSelector(
        (state: RootState) => state.CreateProperty.propertyData
    );
    const [searchTerm, setSearchTerm] = React.useState('');
    const [propertyListData, setPropListData] = useState([])
    const [loading, setLoading] = React.useState<boolean>(false);

    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            hdPropertyData();
        });

        return unsubscribe;
    }, [navigation]);

    // Handle the API call, passing search term if available
    const hdPropertyData = async () => {
        setLoading(true)
        const response = await dispatch(landlordProperty({ search: searchTerm })).unwrap();
        // console.log("response in 32", JSON.stringify(response));
        setLoading(false)
        setPropListData(response?.response?.data[0]?.data)
    }

    const handleSearchChange = () => {
        hdPropertyData();
    };

    const clearSearch = () => {
        setSearchTerm('');
        hdPropertyData();
    };

    const renderEmptyComp = () => {
        return (
            <View style={{alignSelf: "center", justifyContent: "center",marginTop:deviceHeight * 0.3}}>
                <Text style={{
                    fontSize: 14,
                    fontFamily: FontText.light,
                    fontWeight: '400',textAlign:"center"
                }}>No Property found!</Text>
            </View>
        );
    }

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
                    paddingTop: Platform.OS === 'ios' ? insets.top + 10 : insets.top + 10
                }]}>
                    <TouchableOpacity style={{ marginHorizontal: 15 }}
                        onPress={() => navigation.navigate('HomeTabNavigator', { screen: 'Home' })}
                    >
                        <Image
                            source={Img.goback}
                            style={styles.menu}
                        />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>Manage Property</Text>
                    </View>
                    <View style={{ marginLeft: "auto", flexDirection: "row", alignItems: "center" }}>

                        <Image
                            source={Img.bell}
                            style={[styles.setting, { marginHorizontal: 10 }]}
                        />
                    </View>
                </View>
            </LinearGradient>
            <View style={{ marginTop: 25 }}>
                <TextInput
                    style={styles.input}
                    placeholder='Find Property'
                    value={searchTerm}
                    onChangeText={(txt) => setSearchTerm(txt)}
                />
                {searchTerm.length > 1 && (
                    <TouchableOpacity style={styles.search} onPress={handleSearchChange}>
                        <Image
                            source={Img.search}
                            style={{ width: 24, height: 24, resizeMode: "contain" }}
                        />
                    </TouchableOpacity>
                )}


                <View style={styles.absView}>

                </View>
                {/* <View style={styles.filtView}>
                    <Image
                        source={Img.filter}
                        style={{ width: 24, height: 24, resizeMode: "contain" }}
                    />
                </View> */}
            </View>
            {loading ? renderLoader() :
                <FlatList
                    contentContainerStyle={{ marginHorizontal: 20, marginTop: 20 }}
                    showsVerticalScrollIndicator={false}
                    data={propertyListData || []}
                    renderItem={({ item }) => {
                        return <FindProperty item={item} />
                    }}
                    keyExtractor={(item) => item._id}
                    ItemSeparatorComponent={() => <View style={{ paddingVertical: 13 }} />}
                    ListFooterComponent={() => <View style={{ marginBottom: 50 }} />}
                    ListEmptyComponent={renderEmptyComp}
                />
            }


            <View>
                <PrimaryBtn
                    txt={'+ Create Property'}
                    destination={{ screen: 'PropertyNavigator', params: { screen: 'Createproperty' } }}
                    clr={Color.white}
                    bgcolor={Color.primary}
                    mgnBtm={30}
                    onPress={hdPropertyData}
                />
            </View>
        </View>
    )
}

export default ManageProperty

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    linearGradient: {
        // flex: 1,
        height: Platform.OS === 'android' ? 100 : 110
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
    input: {
        width: '90%',
        paddingVertical: 20,
        alignSelf: "center",
        backgroundColor: Color.white,
        borderRadius: 12,
        fontSize: 14,
        fontFamily: FontText.light,
        fontWeight: '400',
        letterSpacing: 0.2,
        paddingLeft: 20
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
    search: {
        position: 'absolute',
        right: 40,
        top: 20
    }
})