import {
  FlatList,
  Image,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
  Alert,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Asset,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { FontText } from '../../utils/CustomFont';
import { Img } from '../../utils/ImagePath';
import { Color } from '../../utils/colors';
import { ScrollView } from 'react-native-gesture-handler';
import { deviceHeight, deviceWidth } from '../../utils/utli';
import { BOTTOM_PADDING_SPACE } from '../../utils/DimensionApi';
import { getdeletes, getStaticContent } from '../../redux/static.slice';
import { AppDispatch, RootState } from '../../redux/store';
import Toast from 'react-native-toast-message';
import PrimaryBtn from '../../components/PrimaryBtn';
import { showToast, TOAST_TYPE } from '../../utils/Toast';
import { userCreate } from '../../redux/user.slice/user.networks';
import { userCreates } from '../../redux/user.slice';
import { getUpload, resetUploadedImageUrl } from '../../redux/complaint.slice';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import ImagePicker from 'react-native-image-crop-picker';
import { getLandLordProfile } from '../../redux/static.slice/networks';

const MyProfile = () => {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [image, setImage] = useState<Partial<Asset>>();
  const navigation = useNavigation();
  const [profileData, setProfileData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const landLordId = useSelector((state: RootState) => state.user.userId);
  const landlordId = useSelector((state: RootState) => state.user.userId);

  //  const profiles = useSelector((state: RootState) => state.profile.Profile);
  const userTemp = useSelector((state: RootState) => state.profile.userProfile);
  const profileImg = useSelector(
    (state: RootState) => state.Complaint.uploadedImageUrl,
  );
  // console.log("usertempppp", userTemp);

  const dispatch = useDispatch<AppDispatch>();

  // const [name, setName] = useState(userTemp?.data?.name || '');
  const [name, setName] = useState('N/A');

  useEffect(() => {
    if (profileData) {
      setName(profileData.name || 'N/A');
    }
  }, [profileData]);


  const closeModal = () => {
    setModalVisible(false);
    setIsModalVisible(!isModalVisible);
  };
  const profileUpdate = async () => {
    const regex = /^[a-zA-Z\s'-]+$/;
    if (name && !regex.test(name)) {
      Toast.show({
        type: 'error',
        text1: 'Please enter valid name',
      });
      return;
    }
    try {
      console.log('User ID:', landLordId);
      if (!landLordId) {
        setError('User ID is not available');
        return;
      }

      // setloading(true);
      const response = await dispatch(
        userCreates({
          name,
          // profileImage: image,
          profileImage: image,

          landlordId
        }),

      ).unwrap();
      // setloading(false);
      if (response?.status === true) {
        Toast.show({
          type: 'success',
          text1: 'name change',
        });
      }
      navigation.navigate('HomeTabNavigator', {
        screen: 'Home',
      });
      handleNavigation();
    } catch (error: any) {
      console.log('error insode 70', error);
    }
  };

  const deleteAccount = async () => {
    try {
      console.log('Logging out...');
      await dispatch(getdeletes()).unwrap();
      dispatch(resetUploadedImageUrl());
      navigation.reset({
        index: 0,
        routes: [{ name: 'AuthNavigator', params: { screen: 'Login' } }],
      });
    } catch (err) {
      console.log('Error logging out:', err);
    }
  };

  const chooseCamera = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      setIsModalVisible(!isModalVisible);
      handleImageUpload(image);
    });
  };

  const chooseImageFromGallery = async () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    }).then(image => {
      console.log('image inside chooseImageFromGallery', image);
      setIsModalVisible(!isModalVisible);
      handleImageUpload(image);
    });
  };

  const handleImageUpload = async (image: any) => {
    if (image) {
      try {
        const formData = new FormData();
        formData.append('file', {
          uri: image?.path,
          type: image?.mime,
          name: `profile${Math.random() * 1000}.jpg`,
        });

        const uploadResponse = await dispatch(getUpload(formData)).unwrap();
        console.log('uploadResponse', uploadResponse);

        setImage(uploadResponse?.response[0]);
        if (uploadResponse?.status === 200) {
          Toast.show({
            type: 'success',
            text1: 'Image uploaded successfully',
          });
        } else {
          Toast.show({
            type: 'error',
            text1: 'Something went wrong!',
            text2: 'Please try again',
          });
        }
      } catch (error) {
        console.error('Error uploading image:', error);
        Toast.show({
          type: 'error',
          text1: 'Please try again',
        });
      }
    } else {
      console.log('No image selected');
    }
  };

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!landLordId) {
        setError('User ID is not available');
        return;
      }

      try {
        const result = await getLandLordProfile({ landLordId });

        if (result.status && result.response) {
          if (result.response.data) {
            setProfileData(result.response.data);
            console.log(' profile data:', result.response.data);
          } else {

            setError('Profile data is empty.');
          }
        } else {
          setError(result.message || 'Failed to fetch profile data');
        }
      } catch (err) {
        setError('Failed to fetch profile data');
        console.error('Error in fetchProfileData:', err);
      }
    };

    fetchProfileData();
  }, [landLordId]);

  const OnYesClick = () => {
    deleteAccount();
    setModalVisible(!modalVisible);
  };
  return (
    <View style={styles.container}>
      <StatusBar translucent={true} barStyle={'light-content'} />
      <LinearGradient
        colors={['#010101', '#484848']}
        style={styles.linearGradient}>
        <View
          style={[
            styles.header,
            {
              paddingTop:
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40,
            },
          ]}>
          <TouchableOpacity
            style={{ marginHorizontal: 15 }}
            onPress={() =>
              navigation.navigate('HomeTabNavigator', {
                screen: 'Home',
              })
            }>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>My Profile</Text>
          </View>
        </View>
      </LinearGradient>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={styles.userDetail}>
            {/* <Image
          source={
            image || userTemp?.data?.profileImage
              ? {uri: image || userTemp?.data?.profileImage}
              : Img.newProfile
          }
          style={styles.user}
        /> */}

            <Image
              source={
                image || profileData?.profileImage
                  ? { uri: image || profileData?.profileImage }
                  : Img.dummyProfile
              }
              style={styles.user}
            />
            {/* <Image source={Object.keys(image).length > 0 ? { uri: image.originalPath } : Img.newProfile} style={styles.user} /> */}
            <TouchableOpacity
              style={styles.editContainer}
              onPress={() => setIsModalVisible(!isModalVisible)}>
              <Image source={Img.edit} style={styles.editImg} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{}}
            keyboardShouldPersistTaps="always"
            contentContainerStyle={{
              paddingTop: 15,
              paddingBottom: 30,
            }}
            automaticallyAdjustKeyboardInsets={true}>
            <View>
              <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
                <Text style={styles.Name}>Name</Text>
              </View>
              <View>
                {/* {error && <Text style={{color: 'red'}}>{error}</Text>}
            {profileData ? (
              <Text>Name: {profileData.email || 'N/A'}</Text>
            ) : (
              <Text>No profile data available.</Text>
            )} */}
              </View>

              <TextInput
                value={name}
                style={styles.inputt}
                onChangeText={setName}
                multiline={false}
              />
              <View style={styles.editContainerImg}>
                <Image source={Img.edit} style={styles.editImg} />
              </View>
            </View>
            {profileData?.email && (
              <View style={{ marginTop: 0 }}>
                <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
                  <Text style={styles.Name}>Email</Text>
                </View>

                <TextInput
                  placeholder={profileData?.email}
                  style={styles.inputt}
                  editable={false}
                  placeholderTextColor={Color.plctxtinpt}
                />
                <View style={styles.editContainerImg}></View>
              </View>
            )}
            <View>
              <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
                <Text style={styles.Name}>Phone Number</Text>
              </View>

              <TextInput
                placeholder={profileData?.phone}
                style={styles.inputt}
                editable={false}
              />

              <View style={styles.editContainerImg}></View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>

      <TouchableOpacity
        style={styles.savebtn}
        activeOpacity={0.7}
        onPress={() => {
          handleImageUpload();
          profileUpdate();
        }}>
        <Text style={styles.save}>Save</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => setModalVisible(!modalVisible)}>
        <Text style={styles.delete}>Delete Account</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
              Are you Sure you want to delete this account
            </Text>
            <View style={styles.btnContainer}>
              <TouchableOpacity
                style={styles.yesContainer}
                onPress={OnYesClick}>
                <Text style={styles.yes}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.noContainer}
                onPress={() => setModalVisible(!modalVisible)}>
                <Text style={[styles.yes, { color: Color.primary }]}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => {
          setIsModalVisible(!isModalVisible);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
              <Image source={Img.cancel} style={styles.closeIcon} />
              ``
            </TouchableOpacity>
            <Text style={styles.modalText}>Select Image </Text>
            <TouchableOpacity style={styles.btn} onPress={() => chooseCamera()}>
              <Text style={styles.delete}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, { marginTop: 10 }]}
              onPress={() => chooseImageFromGallery()}>
              <Text style={styles.delete}>Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>

  );
};

export default MyProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: BOTTOM_PADDING_SPACE,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 160 : 180,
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
  img: {
    width: 61,
    height: 63,
    resizeMode: 'cover',
  },
  itemContainer: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0EBEB',
    borderRadius: 12,
    backgroundColor: Color.white,
    paddingVertical: 20,
    boxShadow: '-1px 4px 4px rgba(0, 0, 0, 0.25)',
  },
  nameRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black,
  },
  image: {
    width: 16,
    height: 15,
    resizeMode: 'contain',
    tintColor: '#101010',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 2,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%', // Take half of the available width
  },
  callImg: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  emailImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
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
    resizeMode: 'contain',
    tintColor: Color.black,
  },
  imgContainer: {
    width: 53,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    paddingLeft: 15,
    justifyContent: 'space-between',
  },
  input: {
    width: '90%',
    paddingVertical: 20,
    alignSelf: 'center',
    backgroundColor: Color.white,
    borderRadius: 12,
    fontSize: 14,
    fontFamily: FontText.regular,
    fontWeight: '400',
    letterSpacing: 0.2,
    paddingLeft: 40,
  },
  absView: {
    position: 'absolute',
    left: 30,
    top: 18,
  },
  filtView: {
    position: 'absolute',
    right: 30,
    top: 18,
  },
  user: {
    width: 141,
    height: 141,
    resizeMode: 'cover',
    borderRadius: 90,
    borderColor: Color.white,
    borderWidth: 1,
  },
  userDetail: {
    alignSelf: 'center',
    marginTop: -70,
  },
  Daniela: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '600',
    color: Color.black,
    textAlign: 'center',
    paddingVertical: 10,
  },
  email: {
    fontSize: 14,
    fontFamily: FontText.light,
    fontWeight: '400',
    color: '#7D7D7D',
    lineHeight: 18,
  },
  circleImg: {
    width: 4,
    height: 4,
    resizeMode: 'contain',
  },
  subContent: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  borderView: {
    borderBottomWidth: 1,
    borderBottomColor: '#E6E6E6',
    marginHorizontal: 20,
    paddingTop: 25,
  },
  doc: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.black,
    lineHeight: 20,
  },
  editImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  editContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  Name: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.black,
    lineHeight: 20,
    paddingLeft: 15,
  },
  inputt: {
    fontSize: 14,
    fontFamily: FontText.light,
    fontWeight: '400',
    color: Color.plctxtinpt,
    // lineHeight: 18,
    letterSpacing: 0.1,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingVertical: 18,
    width: '90%',
    alignSelf: 'center',
    borderRadius: 10,
    paddingLeft: 10,
  },
  editContainerImg: {
    position: 'absolute',
    bottom: 18,
    right: 30,
  },
  delete: {
    fontSize: 16,
    fontFamily: FontText.light,
    fontWeight: '400',
    color: Color.black,
    lineHeight: 20,
    justifyContent: 'center',
    textAlign: 'center',
  },
  deleteBtn: {
    width: '90%',
    alignSelf: 'center',
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: Color.black,
    borderRadius: 8,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '400',
    color: '#101010',
    lineHeight: 18,
  },
  yes: {
    fontSize: 14,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.white,
    lineHeight: 18,
  },
  yesContainer: {
    backgroundColor: Color.primary,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  noContainer: {
    backgroundColor: Color.white,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
    borderColor: Color.primary,
    borderWidth: 1,
    marginLeft: 15,
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  savebtn: {
    backgroundColor: '#FFB83A',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    alignSelf: 'center',
    paddingVertical: 15,
    marginBottom: 15,
  },
  save: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeButton: {
    alignItems: 'flex-end',
    marginRight: 0,
    alignSelf: 'flex-end',
    marginTop: 0,
    backgroundColor: Colors.yellow,
    borderRadius: 10,
  },
  closeIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    tintColor: Color.black,
  },
  btn: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: Color.primary,
    padding: 15,
    borderWidth: 0,
    borderRadius: 10,
  },
});
