import {
  Image,
  ImageBackground,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';

import Accounticon from 'react-native-vector-icons/MaterialCommunityIcons';
import PhoneIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import Location from 'react-native-vector-icons/Entypo';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ScreenDimensions } from '../utils/DimensionApi';
import { FontText } from '../utils/CustomFont';
import Nearby from './Nearby';
import { Img } from '../utils/ImagePath';
import { Color } from '../utils/colors';
import { deviceWidth } from '../utils/utli';

interface PropertyInfoCardProps { }

const PropertyInfoCard: React.FC<PropertyInfoCardProps> = ({ info }: any) => {
  const navigation = useNavigation();
  console.log("indfooo", info?.property_images?.length);
  const [modalVisible, setModalVisible] = useState(false);

  const handleOpenModal = () => {
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  return (
    <View
      style={styles.container}
    // onPress={() => navigation.navigate('PaymentHomeForm')}
    >
      <View style={styles.imgcontainer}>
        {info?.property_images?.length === 1 ? (
          <View style={styles.largehosteimgstyle}>
            <Image
              source={info?.property_images ? { uri: info?.property_images[0] } : Img.hstdetail}
              style={styles.hstdetailstyle}
            />
          </View>
        ) : info?.property_images?.length === 2 ? (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Image
                source={info?.property_images ? { uri: info?.property_images[0] } : Img.hstdetail}
                style={styles.hstimgs}
              />
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", marginHorizontal: 8 }}>
              <Image
                source={info?.property_images ? { uri: info?.property_images[1] } : Img.hstdetail}
                style={styles.hstimgs2}
              />
            </View>
          </View>
        ) : (
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Image
                source={info?.property_images ? { uri: info?.property_images[0] } : Img.hstdetail}
                style={styles.hstimgs}
              />
            </View>
            <View style={{}}>
              <View style={{ alignItems: "center", marginBottom: 8 }}>
                <Image
                  source={info?.property_images ? { uri: info?.property_images[1] } : Img.hstdetail}
                  style={styles.hstimgs3}
                />
              </View>
              <TouchableOpacity style={{ marginHorizontal: 8 }} onPress={handleOpenModal}>
                <Image
                  source={info?.property_images ? { uri: info?.property_images[2] } : Img.hstdetail}
                  style={styles.hstimgs3}
                />
                {info?.property_images?.length > 3 && <View style={{ position: "absolute", top: 22, left: 50 }}>
                  <Text style={{ alignSelf: 'center', fontSize: 30, color: Color.white }}>
                    +{info?.property_images.length - 3}
                  </Text>
                </View>}
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <View style={[styles.idcontainer, { marginTop: 20 }]}>
        <View style={styles.id}>
          <View style={{ width: "80%" }}>
            <Text style={styles.idtxt}>ID : {info?.property_id}</Text>
            {info?.address && <Text style={[styles.hostelnametxt]}>
              {info?.address}
            </Text>}
          </View>

        </View>
        <Image source={{ uri: info?.property_logo }} style={styles.hostellogoiconstyle} />
      </View>
      <View>
        <Text style={styles.wardendetailtxt}>Warden manager details</Text>
        <View style={styles.persondetailcontainer}>
          <View style={styles.namedetailcontainer}>
            <Accounticon
              name="account-circle-outline"
              size={18}
              color={Color.clr87}
            />
            <Text style={[styles.namedetailtxt, { paddingLeft: 5 }]}>
              {info?.warden_details?.name}
            </Text>
          </View>
          <View style={styles.phonedetailcontainer}>
            <PhoneIcon name="phone-outline" size={18} color={'#878787'} />
            <Text style={styles.phoneno}>{info?.warden_details?.phone}</Text>
          </View>
        </View>
        <View style={styles.nearbyplacescontainer}>
          <View style={styles.nearbycontainer}>
            {info?.near_by_places && <Nearby nearbyplaces={info?.near_by_places} />}
          </View>
        </View>
        <View>
          <Text style={styles.overviewtxt}>Overview</Text>
          <View style={styles.overviewline}></View>
          <View style={styles.overviewdetailcontainer}>
            <View style={styles.propertytransporaty}>
              <Text style={styles.propertytypetxt}>Property Type</Text>
              <Text style={styles.properttnametxt}>{info?.availableFor} Hostel</Text>
            </View>
            <View>
              <Text style={styles.hosteltxt}>Hostel Transportation</Text>
              <Text style={styles.hostelcab}>{info?.hostel_transportation || 'NA'}</Text>
            </View>
          </View>
          <View style={[styles.overviewdetailcontainer, { width: '86%' }]}>
            <View style={styles.propertytransporaty}>
              <Text style={styles.propertytypetxt}>Food facility</Text>
              <Text style={styles.properttnametxt}>{info?.food_menu}</Text>
            </View>
            <View>
              <Text style={styles.hosteltxt}>Building type</Text>
              <Text style={styles.hostelcab}>{info?.building}</Text>
            </View>
          </View>
          {/* <View style={styles.overviewdetailcontainer}>
            <View style={styles.propertytransporaty}>
              <Text style={styles.propertytypetxt}>Food facility</Text>
              <Text style={styles.properttnametxt}>Available veg/Non veg</Text>
            </View>
            <View>
              <View style={styles.propertytransporaty}>
                <Text style={[styles.hosteltxt]}>Building type</Text>
                <Text style={styles.hostelcab}>5 Floor</Text>
              </View>
            </View>
          </View> */}
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity onPress={handleCloseModal} style={styles.closeButton}>
              <Image source={Img.cancel} style={{ width: 30, height: 30, resizeMode: "contain", tintColor: '#fff' }} />
            </TouchableOpacity>
            <ScrollView>
              {info?.property_images?.map((image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={styles.modalImage}
                />
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>


    </View>
  );
};

export default PropertyInfoCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.white,
    elevation: 5,
    shadowColor: '#000', // Shadow color (iOS)
    shadowOffset: { width: 0, height: 2 }, // Shadow position (iOS)
    shadowOpacity: 0.2, // Shadow transparency (iOS)
    shadowRadius: 4,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginTop: 20,
    borderRadius: 10,
  },
  subcontainer: {
    paddingHorizontal: 20,
  },
  largehosteimgstyle: { marginBottom: 10 },
  hstdetailstyle: {
    width: deviceWidth * 0.8,
    height: deviceWidth * 0.4,
    resizeMode: 'cover',
    borderRadius: 10
  },
  hstimgs: {
    width: deviceWidth * 0.5,
    height: deviceWidth * 0.4,
    resizeMode: 'cover',
    borderRadius: 10
  },
  hstimgs2: {
    width: deviceWidth * 0.3,
    height: deviceWidth * 0.4,
    resizeMode: 'cover',
    borderRadius: 10
  },
  hstimgs3: {
    width: deviceWidth * 0.3,
    height: deviceWidth * 0.2,
    resizeMode: 'cover',
    borderRadius: 10
  },

  morehosteliconstyle: {
    width: ScreenDimensions.screenWidth * 0.22,
    height: ScreenDimensions.screenHeight * 0.12,
    resizeMode: 'cover',
  },
  mmorehostelicon: {
    marginTop: 10,
    width: ScreenDimensions.screenWidth * 0.22,
    height: ScreenDimensions.screenHeight * 0.12,
    resizeMode: 'cover',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subimagecontainer: {},
  imgcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  idcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hostellogoiconstyle: {
    width: 50,
    height: 50,
    resizeMode: 'cover',
    borderRadius: 10
  },
  persondetailcontainer: {
    flexDirection: 'row',
    marginTop: 5,
  },
  namedetailcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  phonedetailcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 25,
  },
  nearbycontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nearbyplacescontainer: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    marginRight: 10,
    marginLeft: -5,
  },
  overviewline: {
    marginTop: 5,
    borderColor: '#BEC1C4',
    borderWidth: Platform.OS == 'ios' ? 0.5 : 0.5,
  },
  propertytransporaty: {},
  overviewdetailcontainer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  idtxt: {
    fontSize: 14,
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: '#101010',
  },
  hostelnametxt: {
    fontSize: 12,
    fontFamily: FontText.medium,
    color: Color.clr87,
    lineHeight: 16,
  },
  wardendetailtxt: {
    marginTop: 10,
    fontSize: 14,
    fontFamily: FontText.medium,
    color: Color.black,
    lineHeight: 18,
  },
  namedetailtxt: {
    fontSize: 12,
    fontFamily: FontText.medium,
    color: Color.clr87,
    lineHeight: 18,
  },
  phoneno: {
    fontSize: 12,
    fontFamily: FontText.medium,
    color: '#878787',
    lineHeight: 18,
  },
  nearbytxt: {
    fontSize: 12,
    fontFamily: FontText.medium,
    color: '#000000',
    lineHeight: 16,
  },
  overviewtxt: {
    fontSize: 12,
    fontFamily: FontText.medium,
    color: Color.clr87,
    lineHeight: 16,
  },
  propertytypetxt: {
    fontSize: 10,
    fontFamily: FontText.light,
    color: Color.clr87,
    fontWeight: '400',
    lineHeight: 16,
  },
  properttnametxt: {
    fontSize: 10,
    fontFamily: FontText.regular,
    color: '#101010',
    lineHeight: 16,
    fontWeight: '400',
  },
  hosteltxt: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: FontText.light,
    color: Color.clr87,
    lineHeight: 16,
  },
  hostelcab: {
    fontSize: 10,
    fontFamily: FontText.regular,
    color: '#101010',
    lineHeight: 16,
    fontWeight: '400',
  },
  foodfaciltytxt: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: FontText.light,
    color: Color.clr87,
    lineHeight: 16,
  },
  vegnonvegtxt: {
    fontSize: 10,
    fontFamily: FontText.regular,
    color: '#101010',
    lineHeight: 16,
    fontWeight: '400',
  },
  foodfacilitycontainer: {
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    height: '80%',
  },
  modalImage: {
    width: '100%',
    height: 200,
    marginBottom: 10,
    borderRadius: 10
  },
  closeButton: {
    backgroundColor: Color.primary,
    padding: 2,
    borderRadius: 5,
    alignSelf: 'flex-end',
    marginBottom: 20
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
  },
});
