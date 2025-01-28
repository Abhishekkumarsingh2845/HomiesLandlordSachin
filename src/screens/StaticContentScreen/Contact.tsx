import { Image, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Img } from '../../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import ContactDetail from '../../components/ContactDetail';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Color } from '../../utils/colors';
import { FontText } from '../../utils/CustomFont';
import { useDispatch, useSelector } from 'react-redux';
import { getcontact } from '../../redux/static.slice';
import { AppDispatch, RootState } from '../../redux/store';

const Contact = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const dispatch = useDispatch<AppDispatch>();

    React.useEffect(() => {
        // Fetch contact data when the component mounts
        getContactDetails();
    }, []);

    const staticContentData = useSelector((state: RootState) => state.staticContent);
    console.log('staticContentData', staticContentData);

    const getContactDetails = async () => {
        try {
            // Dispatch the action to fetch contact details
            await dispatch(getcontact()).unwrap();
        } catch (err) {
            console.log('Error fetching contact content:', err);
        }
    };

    // Assuming the data is inside staticContentData.data[0]
    const contactData = staticContentData?.data ? staticContentData.data[0] : null;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle={'light-content'} translucent={true} />
            <LinearGradient colors={['#010101', '#484848']} style={styles.linearGradient}>
                <View
                    style={[
                        styles.header,
                        {
                            paddingTop: Platform.OS === 'ios' ? insets.top + 10 : insets.top + 30,
                        },
                    ]}
                >
                    <TouchableOpacity
                        style={{ marginHorizontal: 15 }}
                        onPress={() => navigation.navigate('HomeTabNavigator', { screen: 'Home' })}
                    >
                        <Image source={Img.goback} style={styles.menu} />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>Contact Us</Text>
                    </View>
                </View>
            </LinearGradient>
            <View style={styles.subcontainer}>
                {contactData ? (
                    <ContactDetail
                        title={contactData.title}
                        message={contactData.description || 'No description available'}
                        imageSource={Img.help}
                    />
                ) : (
                    <Text style={styles.text}>No Data</Text>
                )}

            </View>
        </SafeAreaView>
    );
};

export default Contact;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F1F1',
    },
    subcontainer: {
        paddingHorizontal: 15,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    linearGradient: {
        height: 100,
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
    text: {
        fontSize: 14,
        color: '#7D7D7D',
    },
});
