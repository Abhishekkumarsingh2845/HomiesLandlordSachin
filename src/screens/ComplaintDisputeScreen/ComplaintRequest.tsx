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
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../redux/store';
import {getMyRequest, getMyUpate} from '../../redux/complaint.slice';

const ComplaintRequest = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const propertyImages = [
    {id: 1, image: Img.up},
    {id: 2, image: Img.up},
    {id: 3, image: Img.up},
  ];
  const route = useRoute();
  const {complaint} = route.params || {};
  var complaintId = complaint?._id;
  console.log('Complaint:', complaint);
  console.log('User ID:', complaintId);
  const dispatch = useDispatch<AppDispatch>();

  const [clickCount, setClickCount] = useState(0);
  const [isProgressVisible, setIsProgressVisible] = useState(false);

  // useEffect(() => {
  //   complaints();
  // }, []);

  useEffect(() => {
    if (complaintInProgress) {
      // If complaintInProgress changes, hit the API again
      complaints();
    }
  }, [complaintInProgress]); // Dependency array with complaintInProgress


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

  const complaintInProgress = complaint?.complaintStatus;
  console.log('complaintInProgresscomplaintInProgress',complaintInProgress);


  const complaintsss = async (status:string) => {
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
    
  if(clickCount === 0){
    complaintsss('Accept')
    setClickCount(1)
  }else if(clickCount === 1){
    complaintsss('inProgress')
    setClickCount(2)
  }else if(clickCount === 2){
    complaintsss('Completed')
    setClickCount(3)
  }else{
    return 
  }
    // Cycle through states based on current progress
    
  
    // Call complaint update API after updating progress status
    
  
    // Make progress bar visible after a click
    setIsProgressVisible(true);
  };
  

  // const handleNavigation = () => {
  //   // Prevent status change once it's "completed"
  //   if (progressStatus === 'Completed') return;

  //   complaintsss(); // Update complaint status with the current progress

  //   // Cycle through 'accept', 'inProgress', 'completed' states
  //   setProgressStatus(prevStatus => {
  //     console.log('prevststus', prevStatus);

  //     if (prevStatus === 'Accept') {
  //       console.log('inside accept');

  //       return 'inProgress';
  //     } else if (prevStatus === 'inProgress') {
  //       console.log('inside inProgress');
  //       return 'Completed';
  //     }
  //     return 'Accept'; // Reset to 'accept' after 'completed' (won't be used)
  //   });

  //   setIsProgressVisible(true);
  // };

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
        <Image source={Img.userImage} style={styles.user} />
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
            {complaint?.userDetails?.[0]?.phone}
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
        <Text style={styles.doc}>Attachments</Text>
      </View>

      <FlatList
        horizontal
        data={propertyImages}
        renderItem={({item}) => (
          <View style={styles.imageContainer}>
            <Image source={item.image} style={styles.image} />
          </View>
        )}
        keyExtractor={(item, index) => item.id.toString()}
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
                clickCount === 1 ||
                clickCount === 2 ||
                clickCount === 3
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
                clickCount === 2||
                clickCount === 3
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
              source={
                clickCount === 3 ? Img.tickicon : Img.uncheckicon
              } // Color Completed only when completed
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
      txt={clickCount === 0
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
