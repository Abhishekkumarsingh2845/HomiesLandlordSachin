import { View, Text, SafeAreaView, TouchableOpacity, Platform, StatusBar, StyleSheet, Image } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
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
            <LinearGradient
                colors={['#010101', '#484848']}
                style={styles.linearGradient}>
                <View
                    style={[
                        styles.header,
                        {
                            paddingTop:
                                Platform.OS === 'ios' ? insets.top + 10 : insets.top + 15,
                        },
                    ]}>
                    <TouchableOpacity
                        style={{ marginHorizontal: 15 }}
                        onPress={() =>
                            navigation.navigate('HomeTabNavigator', { screen: 'Home' })
                        }>
                        <Image source={Img.goback} style={styles.menu} />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.leadTxt}>FAQs</Text>
                    </View>
                </View>
            </LinearGradient>
            <View style={styles.subcontainer}>
                {staticContentData
                    ? staticContentData?.data?.map((item, index) => (
                        <Faquestion
                            key={item.id}
                            question={item.question}
                            answer={item.answer}
                            index={index}
                        />
                    ))
                    : <>
                        <Text style={{ textAlign: 'center', marginTop: deviceHeight / 2 }}>No Data Found</Text>
                    </>}
            </View>

        </SafeAreaView>
    )
}

export default Faq;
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