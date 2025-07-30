import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { Img } from '../../../utils/ImagePath';
import { FontText } from '../../../utils/CustomFont';
import { Color } from '../../../utils/colors';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TInput from '../../../components/TInput';
import PrimaryBtn from '../../../components/PrimaryBtn';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../../redux/store';
import { subLandLordCreate } from '../../../redux/user.slice';
import Toast from 'react-native-toast-message';
import ImagePicker from 'react-native-image-crop-picker';
import { getUpload } from '../../../redux/complaint.slice';
import { propertySubLanlord } from '../../../redux/CreateProperty.slice';
import { ScrollView } from 'react-native';

const AddSubLandLord = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();

  const dispatch = useDispatch<AppDispatch>();
  const propId = route?.params?.propertyId

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [image, setImage] = useState<Partial<Asset>>()

  const handleNavigation = (data: any) => {
    // navigation.navigate('PropertyNavigator', {
    //   screen: 'PropertyDetail',
    //   params: { data: data },
    // });
    navigation.goBack()
  };

  const handlePress = () => {
    hdCreateSublanlord();
  }

  const hdCreateSublanlord = async () => {
    if (!name || !email || !phone) {
      Toast.show({
        type: 'error',
        text1: 'Please enter all the fields!'
      })
      return;
    }
    else if (!image) {
      Toast.show({
        type: 'error',
        text1: 'Please upload image!'
      })
      return;
    }

    else {
      const res = await dispatch(subLandLordCreate({
        name: name,
        phone: phone,
        email: email,
        profileImage: image[0],
        propertyAccess: [
          {
            propertyId: propId
          }
        ]
      })).unwrap();
      console.log("RESPONSEC INSIDE hdCreateSublanlord", JSON.stringify(res))
      if (res?.status === 200) {
        Toast.show({
          type: 'success',
          text1: res?.message
        });
        handleNavigation(res?.response)
      }
      else {
        Toast.show({
          type: 'error',
          text1: res?.message
        })
      }
    }
  }

  const closeModal = () => {
    setIsModalVisible(!isModalVisible)
  };

  const chooseCamera = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true
    }).then(image => {
      // console.log('image inside chooseCamera', image);
      setIsModalVisible(!isModalVisible)
      handleImageUpload(image)
    })
  }

  const chooseImageFromGallery = async () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true
    }).then(image => {
      console.log('image inside chooseImageFromGallery', image);
      setIsModalVisible(!isModalVisible)
      handleImageUpload(image)
    });

  };

  const handleImageUpload = async (image: any) => {


    if (image) {
      try {

        const formData = new FormData();
        formData.append('file', {
          uri: image?.path,
          type: image?.mime,
          name: `profile${Math.random() * 1000}.jpg`
        });

        const uploadResponse = await dispatch(getUpload(formData)).unwrap();
        console.log('uploadResponse', JSON.stringify(uploadResponse?.response));

        setImage(uploadResponse?.response);
        if (uploadResponse?.status === 200) {
          Toast.show({
            type: 'success',
            text1: 'Image uploaded successfully',
          })
        }
        else {
          Toast.show({
            type: 'error',
            text1: 'Something went wrong!',
            text2: 'Please try again',
          })
        }
      } catch (error) {
        console.error('Error uploading image:', error);
        Toast.show({
          type: 'error',
          text1: 'Please try again',
        })
      }
    } else {
      console.log('No image selected');
    }
  };



  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={['#010101', '#484848']}
        style={styles.linearGradient}>
        <View
          style={[
            styles.header,
            {
              paddingTop:
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 15,
            },
          ]}>
          <TouchableOpacity
            style={{ marginHorizontal: 15 }}
            onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Add Sub Landlord</Text>
          </View>
        </View>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        style={{ flex: 1 }}

      >
        <ScrollView
          contentContainerStyle={{ paddingLeft: '5%', paddingTop: '5%', paddingBottom: 10}}
          keyboardShouldPersistTaps="always"
          automaticallyAdjustKeyboardInsets={true}
        >
          <View style={styles.userDetail}>
            <Image source={image ? { uri: image[0] } : Img.dummyProfile} style={styles.user} />
            {/* <Image source={Object.keys(image).length > 0 ? { uri: image.originalPath } : Img.newProfile} style={styles.user} /> */}
            <TouchableOpacity
              style={styles.editContainer}
              onPress={() => setIsModalVisible(!isModalVisible)}>
              <Image source={Img.edit} style={styles.editImg} />
            </TouchableOpacity>
          </View>
          <View>
            <Text style={styles.Owner}>Name</Text>
            <TInput placeholder="Name" marginTop={5} value={name}
              onChangeText={setName} />
          </View>
          <View>
            <Text style={styles.Owner}>Email ID</Text>
            <TInput placeholder="Email ID" marginTop={5} value={email}
              onChangeText={setEmail} />
          </View>
          <View>
            <Text style={styles.Owner}>Phone Number</Text>
            <TInput
              placeholder="Phone Number"
              marginTop={5}
              keyboardType="phone-pad"
              returnKeyType="done"
              value={phone}
              onChangeText={setPhone}
              maxLength={10}
            />
          </View>
        </ScrollView>
        <PrimaryBtn
          txt={'Save'}
          onPress={handlePress}
          clr={Color.white}
          bgcolor={Color.primary}
          mgnBtm={30}
          mgntop={'auto'}
        />
      </KeyboardAvoidingView>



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
              <Image
                source={Img.cancel}
                style={styles.closeIcon}
              />``
            </TouchableOpacity>
            <Text style={styles.modalText}>Select Image  </Text>
            <TouchableOpacity style={styles.btn} onPress={() => chooseCamera()}>
              <Text style={styles.delete}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, { marginTop: 10 }]} onPress={() => chooseImageFromGallery()}>
              <Text style={styles.delete}>Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>

  );
};

export default AddSubLandLord;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 100 : 110,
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
  setting: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  Owner: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FontText.medium,
    lineHeight: 20,
    color: '#000',
  },
  userDetail: {
    alignSelf: 'center',
    marginTop: 0,
  },
  editContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  user: {
    width: 141,
    height: 141,
    resizeMode: 'cover',
    borderRadius: 90,
    borderColor: Color.white,
    borderWidth: 1,
  },
  editImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    width: "90%",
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
  closeButton: {
    alignItems: "flex-end",
    marginRight: 0,
    alignSelf: "flex-end",
    marginTop: 0,
    backgroundColor: Color.yellow,
    borderRadius: 10,

  },
  closeIcon: { width: 30, height: 30, resizeMode: 'contain', tintColor: Color.black },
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
  btn: {
    width: "90%", alignSelf: "center",
    backgroundColor: Color.primary, padding: 15,
    borderWidth: 0, borderRadius: 10
  }
});
