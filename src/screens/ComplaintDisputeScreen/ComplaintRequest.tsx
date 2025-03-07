import {
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {Color} from '../../utils/colors';
import {Img} from '../../utils/ImagePath'; // Ensure your images are in this file
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FontText} from '../../utils/CustomFont';
import {useNavigation} from '@react-navigation/native';
import PrimaryBtn from '../../components/PrimaryBtn';
import {useRoute} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../redux/store';
import {getMyRequest, getMyUpate} from '../../redux/complaint.slice';

const ComplaintRequest = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const route = useRoute();
  const {complaint} = route.params || {};
  let complaintId = complaint?._id;
  console.log('Complaint:', JSON.stringify(complaint));
  console.log('Property Media:', complaint?.propertyMedia);

  const getDetailComplaint = useSelector(
    (state: RootState) => state.Complaint.oneComplaintDetail,
  );

  const compstatus = getDetailComplaint?.data[0]?.complaintStatus;

  const dispatch = useDispatch<AppDispatch>();

  const [clickCount, setClickCount] = useState(0);
  const [isProgressVisible, setIsProgressVisible] = useState(false);
  const complaintInProgress = complaint?.complaintStatus;

  useEffect(() => {
    complaints();
  }, []);

  useEffect(() => {
    if (compstatus === 'Completed') {
      setClickCount(3);
      setIsProgressVisible(true);
    } else if (compstatus === 'Pending') {
    } else if (compstatus === 'inProgress') {
      setClickCount(2);
      setIsProgressVisible(true);
    } else if (compstatus === 'Accept') {
      setClickCount(1);
      setIsProgressVisible(true);
    }
  }, [compstatus]);

  const complaints = async () => {
    if (!complaintId) {
      console.log('Complaint ID is missing');
      return;
    }

    try {
      await dispatch(getMyRequest({complaintId})).unwrap();
    } catch (err) {
      console.log('Error fetching complaint:', err);
      
    }
  };

  const complaintsss = async (status: string) => {
    const updateData = {
      status, // Update status based on current progress
      complaintId,
    };
    try {
      await dispatch(getMyUpate(updateData)).unwrap();
    } catch (err) {
      console.log('Error fetching updateData:', err);
    }
  };

  const handleNavigation = () => {
    // Prevent status change once it's "completed"

    if (clickCount === 0) {
      complaintsss('Accept');
      setClickCount(1);
    } else if (clickCount === 1) {
      complaintsss('inProgress');
      setClickCount(2);
    } else if (clickCount === 2) {
      complaintsss('Completed');
      setClickCount(3);
    } else {
      return;
    }

    setIsProgressVisible(true);
  };
  const propertyImages =
    complaint?.propertyMedia?.map(media => media.mediaUrl) || [];

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'light-content'}
        translucent={true}
      />
      <LinearGradient
        colors={['#010101', '#484848']}
        style={styles.linearGradient}>
        <View
          style={[
            styles.header,
            {
              paddingTop:
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 30,
            },
          ]}>
          <TouchableOpacity
            style={{marginHorizontal: 15}}
            onPress={() =>
              navigation.navigate('HomeTabNavigator', {screen: 'Complaints'})
            }>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <View>
            <Text style={styles.leadTxt}>Complaint Request </Text>
          </View>
        </View>
      </LinearGradient>
      <View style={styles.userDetail}>
        {/* <Image source={Img.userImage} style={styles.user} /> */}
        <Image
          source={
            complaint?.userDetails?.[0]?.profileImage
              ? {uri: complaint.userDetails[0].profileImage}
              : Img.newProfile
          }
          style={styles.user}
        />
      </View>
      <View>
        <Text style={styles.Daniela}>
          {complaint?.userDetails?.[0]?.name ?? 'N/A'}
        </Text>
      </View>
      <View style={styles.subContent}>
        <View>
          <Text style={styles.email}>
            Room No: {complaint?.propertyDetails?.[0]?.building ?? 'N/A'}
          </Text>
          <Text style={styles.email}>{complaint?.userDetails?.[0]?.email}</Text>
          <Text style={styles.email}>
            {complaint?.userDetails?.[0]?.phone}{' '}
          </Text>
        </View>
      </View>
      <View style={styles.borderView} />
      <View style={{marginHorizontal: 25, marginTop: 20, marginBottom: 8}}>
        <Text style={styles.doc}>Complaints ID </Text>
        <Text style={styles.email}>{complaint?.complaint_id}</Text>
      </View>
      <View style={{marginHorizontal: 25, marginTop: 20, marginBottom: 8}}>
        <Text style={styles.doc}>Description </Text>
        <Text style={styles.email}>{complaint?.complaintDescription} </Text>
      </View>
    

      <View style={{marginHorizontal: 25, marginTop: 20, marginBottom: 8}}>
        <Text style={styles.doc}>Attachements</Text>
      </View>
      <FlatList
        horizontal
        data={complaint?.propertyMedia?.filter(
          item => item.mediaType === 'Image',
        )} // ✅ Filter images only
        renderItem={({item}) => (
          <View style={styles.imageContainer}>
            <Image
              source={{uri: item.mediaUrl}}
              style={styles.image}
              onError={e => console.log('Error loading image:', e)}
            />
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
      />

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={
          complaint?.propertyDetails?.length > 0 &&
          complaint?.propertyDetails[0]?.property_images[0]
        }
        renderItem={({item}) => (
          <View style={styles.imageContainer}>
            <Image source={item.image} style={styles.image} />
          </View>
        )}
        ListEmptyComponent={() => {
          <View style={{alignSelf: 'center', justifyContent: 'center'}}>
            <Text>No Attachements yet!</Text>
          </View>;
        }}
      />

      {/* {isProgressVisible && (
        <View style={styles.progresscontainer}>
          <View style={{alignItems: 'center', marginTop: 10}}>
            <Image
              source={progressStatus === 'accept' ? Img.tickicon : Img.tickicon}
              style={styles.progressstyle}
            />
            <Text>Accept</Text>
          </View>
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#000000',
              marginHorizontal: 5,
            }}
          />
          <View style={{alignItems: 'center', marginTop: 10}}>
            <Image
              source={
                progressStatus === 'inProgress' ? Img.tickicon : Img.uncheckicon
              }
              style={styles.progressstyle}
            />
            <Text>In Progress</Text>
          </View>
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#000000',
              marginHorizontal: 5,
            }}
          />
          <View style={{alignItems: 'center', marginTop: 10}}>
            <Image
              source={
                progressStatus === 'completed' ? Img.tickicon : Img.uncheckicon
              }
              style={styles.progressstyle}
            />
            <Text>Completed</Text>
          </View>
        </View>
      )} */}

      {isProgressVisible && (
        <View style={styles.progresscontainer}>
          {/* Accept Section */}
          <View style={{alignItems: 'center', marginTop: 10}}>
            <Image
              source={
                clickCount === 1 || clickCount === 2 || clickCount === 3
                  ? Img.tickicon
                  : Img.uncheckicon
              } // Color Accept if in any progress state
              style={styles.progressstyle}
            />
            <Text>Accept</Text>
          </View>
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#000000',
              marginHorizontal: 5,
            }}
          />

          {/* In Progress Section */}
          <View style={{alignItems: 'center', marginTop: 10}}>
            <Image
              source={
                clickCount === 2 || clickCount === 3
                  ? Img.tickicon
                  : Img.uncheckicon
              } // Color In Progress if in progress or completed
              style={styles.progressstyle}
            />
            <Text>In Progress</Text>
          </View>
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: '#000000',
              marginHorizontal: 5,
            }}
          />

          {/* Completed Section */}
          <View style={{alignItems: 'center', marginTop: 10}}>
            <Image
              source={clickCount === 3 ? Img.tickicon : Img.uncheckicon} // Color Completed only when completed
              style={styles.progressstyle}
            />
            <Text>Completed</Text>
          </View>
        </View>
      )}
      <View
        style={{
          position: 'absolute',
          bottom: 40,
          width: '100%',
          alignItems: 'center',
        }}>
        {clickCount !== 3 && (
          <PrimaryBtn
            txt={
              clickCount === 0
                ? 'Accept'
                : clickCount === 1
                ? 'In Progress'
                : 'Completed'
            }
            clr={Color.white}
            bgcolor={Color.primary}
            onPress={() => handleNavigation()}
          />
        )}
      </View>
    </View>
  );
};

export default ComplaintRequest;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 98,
    height: 82,
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 170 : 180,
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
  user: {
    width: 122,
    height: 122,
    resizeMode: 'cover',
    borderRadius: 90,
    borderColor: Color.white,
    borderWidth: 6,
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
    paddingTop: 15,
  },
  email: {
    fontSize: 14,
    fontFamily: FontText.regular,
    fontWeight: '400',
    color: '#7D7D7D',
    lineHeight: 18,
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
    fontSize: 16,
    fontFamily: FontText.medium,
    fontWeight: '500',
    color: Color.black,
    lineHeight: 20,
  },
  imageContainer: {
    marginStart: 20,
  },
  progresscontainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 50,
    marginBottom: 100,
  },
  progressstyle: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
