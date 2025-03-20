import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Color } from '../../utils/colors';
import { Img } from '../../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontText } from '../../utils/CustomFont';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from "react";
import io from 'socket.io-client';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/store';
import { ChatHistoryOfparticularGrp } from '../../redux/chat.slice';
import { SOCKET_URL } from '../../Config/Config';
import EmojiPicker, { type EmojiType } from 'rn-emoji-keyboard'
import ImageSelectModal from '../../components/ImageSelectModal';
import ImagePicker from 'react-native-image-crop-picker';
import Toast from 'react-native-toast-message';
import { Asset } from 'react-native-image-picker';
import { getUpload } from '../../redux/complaint.slice';

interface Message {
  id: string;
  text: string;
  time: string;
  sentByMe: boolean;
  timestamp: string;
  msgType: 'text' | 'image';
}

interface sendMsgProps {
  message: string,
  sender: string,
  roomId: string,
  timestamp: string;
  msgType: string
}

const socket = io(SOCKET_URL);

const Message = ({ route }: any) => {
  const grpName = route?.params?.groupName
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [messages, setMessages] = useState<Message[]>([]);
  const userTemp = useSelector((state: RootState) => state.profile.userProfile);
  const userId = userTemp?.data?._id;
  const roomId = route?.params?._id;
  const [text, setText] = useState('')
  const [isOpen, setIsOpen] = React.useState<boolean>(false)
  const dispatch = useDispatch<AppDispatch>();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const isFocus = useIsFocused();
  const [media, setMedia] = useState<'image' | 'video'>('image');
  const [image, setImage] = useState<Partial<Asset>>()

  const getMessages = async () => {
    const response = await dispatch(ChatHistoryOfparticularGrp({
      roomId,
      userId
    })).unwrap();
    setMessages(response?.response?.data?.messages)
  }

  useEffect(() => {
    if (isFocus) {
      getMessages();
    }
  }, [isFocus])

  const closeModal = () => {
    setIsModalVisible(false);
  };

  useEffect(() => {
    if (roomId && userId) {
      socket.emit('joinRoom', { roomId, userId });
    }

    // socket.on("connect", () => {
    //   console.log('Connected to socket:', socket.id);
    // });

    // socket.on("disconnect", () => {
    //   console.log('Disconnected from socket');
    // });

    // socket.on('receiveMessage', (message) => {
    //   setMessages((prevMessages) => [...prevMessages, message]);
    // });

    return () => {
      // socket.off("disconnect");
      // socket.emit('leaveRoom', { roomId, userId });
      // socket.off('receiveMessage');

    };
  }, [roomId, userId]);

  const chooseCamera = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: media !== 'video',
    }).then(image => {
      console.log('image inside Camera', image);
      handleImageUpload(image);
      closeModal();
    }).catch(error => {
      console.log('Camera Error:', error);
    });
  };


  const chooseImageFromGallery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: media !== 'video',
      // multiple: uploadType === 'propertyImage' ? true : false
    }).then(image => {
      console.log('image inside gallery', image);
      handleImageUpload(image);
      closeModal();
    });
  };

  const handleImageUpload = async (image: any) => {
    if (image) {
      console.log("image>>>", image);

      try {
        const formData = new FormData();
        formData.append('file', {
          uri: image?.path,
          type: image?.mime,
          name: `profile${Math.random() * 1000}.jpg`,
        });

        const uploadResponse = await dispatch(getUpload(formData)).unwrap();
        console.log('uploadResponse', JSON.stringify(uploadResponse?.response));

        if (uploadResponse?.status === 200) {
          setImage(uploadResponse?.response);
          const newMessage: Message = {
            id: Math.random().toString(),
            text: '',
            time: new Date().toLocaleTimeString(),
            sentByMe: true,
            timestamp: new Date().toISOString(),
            msgType: 'image',
            imageUrl: uploadResponse?.response?.path,
          };

          // Emit the message to the socket
          socket.emit('send-msg', newMessage);

          // Update the local state with the new message
          setMessages((prevMessages) => [...prevMessages, newMessage]);

          Toast.show({
            type: 'success',
            text1: 'Image uploaded and sent successfully',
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

  const handleSend = () => {
    if (text.trim()) {
      const newMessage: sendMsgProps = {
        roomId: roomId,
        sender: userId,
        message: text,
        timestamp: new Date().toISOString(),
        msgType: image ? image : 'text',
        imageUrl: image ? image : undefined
      };
      socket.emit('send-msg', newMessage);
      setMessages((prevMessages) => [
        ...prevMessages,
        { ...newMessage, time: new Date().toLocaleTimeString() },
      ]);
      setText("");
      setImage(undefined);
    }
  };

  // Group messages by date
  const groupMessagesByDate = (messages: Message[]) => {
    const groupedMessages: { [key: string]: Message[] } = {};

    messages.forEach((message) => {
      const date = new Date(message.timestamp);
      const formattedDate = date.toLocaleDateString();
      if (!groupedMessages[formattedDate]) {
        groupedMessages[formattedDate] = [];
      }
      groupedMessages[formattedDate].push(message);
    });

    return groupedMessages;
  };


  const renderItem = ({ item }: { item: Message }) => {
    console.log("itemmm", item);

    const timestamp = item?.timestamp // Your timestamp
    const date = new Date(timestamp); // Parse the timestamp into a Date object

    // Format the time in IST (Indian Standard Time) in hh:mm format
    const options = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false, // Use 24-hour format (optional, set to `true` for 12-hour format)
      timeZone: 'Asia/Kolkata' // Set the timezone to IST
    };

    const timeInIST = date.toLocaleTimeString('en-IN', options);

    return (
      <View>
        <View
          style={[
            styles.messageContainer,
            styles.sentMessage
          ]}
        >
          <Text style={styles.sentText}>
            {item?.message}
          </Text>
        </View>

        <View
          style={[
            styles.timeContainer,
            styles.timeRight
          ]}
        >
          <Text style={styles.timestamp}>{timeInIST}</Text>
        </View>
      </View>
    );

  };


  const renderDateHeader = (date: string) => {
    console.log("inside ", date);

    // Assuming the date is in dd/mm/yyyy format like "3/3/2025"
    const [day, month, year] = date.split('/'); // Split by '/'

    // Convert it to yyyy-mm-dd format
    const formattedDateString = `${year}-${month?.padStart(2, '0')}-${day?.padStart(2, '0')}`;

    // Create a new Date object using the formatted date string (yyyy-mm-dd)
    const formattedDate = new Date(formattedDateString);

    if (isNaN(formattedDate.getTime())) {
      console.log("Invalid date:", date);
      return null;
    }

    // Format the date to the desired format: "03 Mar 2025"
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    let resultDateString = formattedDate.toLocaleDateString('en-IN', options);

    // Clean up the date string to remove the comma between the parts (e.g., "03 Mar 2025," becomes "03 Mar 2025")
    resultDateString = resultDateString.replace(/,/g, '').trim();

    return (
      <View style={styles.dateHeader}>
        <Text style={styles.dateText}>{date}</Text>
      </View>
    );
  };

  const groupedMessages = groupMessagesByDate(messages);
  const messageSections = Object.keys(groupedMessages).map(date => ({
    date,
    messages: groupedMessages[date]
  }));

  const handlePick = (emojiObject: EmojiType) => {
    console.log(emojiObject)
    setText((prevText) => prevText + emojiObject?.emoji)
  }
  return (
    <>
      <View style={styles.container}>
        <StatusBar
          backgroundColor={'transparent'}
          barStyle={'light-content'}
          translucent={true}
        />
        <LinearGradient colors={['#010101', '#484848']} style={styles.linearGradient}>
          <View style={[styles.header, { paddingTop: Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40 }]}>
            <TouchableOpacity style={{ marginHorizontal: 15 }}
              // onPress={() => navigation.goBack()}
              onPress={() => navigation.navigate('HomeTabNavigator', { screen: 'Chat' })}>
              <Image source={Img.goback} style={styles.menu} />
            </TouchableOpacity>
            <View>
              <Text style={styles.leadTxt}>{grpName || 'Group'}</Text>
            </View>
          </View>
        </LinearGradient >


        <FlatList
          data={messageSections}
          renderItem={({ item }) => (
            <View>
              {/* {renderDateHeader(item.date)} */}
              {item.messages.map((message, index) => renderItem({ item: message }))}
            </View>
          )}
          keyExtractor={(item) => item._id}
          style={styles.chatArea}
        />

        <View style={styles.inputArea}>
          <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
            <Image source={Img.emjo} style={[styles.menu, { tintColor: Color.primary }]} />
          </TouchableOpacity>
          <TextInput
            style={styles.inputs}
            placeholder="Type here......."
            value={text}
            onChangeText={setText}
          />
          <EmojiPicker
            onEmojiSelected={handlePick}
            open={isOpen}
            onClose={() => setIsOpen(false)} />

          <TouchableOpacity onPress={() => setIsModalVisible(!isModalVisible)}>
            <Image source={Img.md} style={[styles.menu, { tintColor: Color.primary }]} />
          </TouchableOpacity>

          <TouchableOpacity onPress={handleSend}>
            <Image source={Img.send} style={[styles.menu, { tintColor: Color.primary, marginHorizontal: 10 }]} />
          </TouchableOpacity>
        </View>

      </View>

      <ImageSelectModal
        isVisible={isModalVisible}
        closeModal={closeModal}
        chooseCamera={chooseCamera}
        chooseImageFromGallery={chooseImageFromGallery}
      />
    </>
  );

};

export default Message;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  containers: {
    padding: 20
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.medium,
    lineHeight: 18,
    color: Color.black
  },
  input: {
    borderWidth: 1,
    borderColor: Color.blacklow,
    borderRadius: 8,
    fontFamily: FontText.light,
    padding: 10,
    marginTop: 3,
    textAlignVertical: 'top',
    backgroundColor: Color.white,
    paddingTop: 10,
    height: 328,
  }
  ,
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linearGradient: {
    height: Platform.OS === 'android' ? 120 : 120,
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
  overView: {
    fontFamily: FontText.medium,
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 20
  },
  today: {
    fontFamily: FontText.light,
    fontSize: 10,
    fontWeight: "400",
    lineHeight: 20,
    color: Color.black
  },
  collapseImg: {
    width: 16,
    height: 16,
    resizeMode: "contain"
  },
  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderWidth: 1,
    paddingHorizontal: 15,
    marginHorizontal: 8,
    borderRadius: 25,
    marginBottom: 30,
    borderColor: "#ddd",
    borderTopWidth: 1,
  },
  inputs: {
    flex: 1,
    marginStart: 5,
    height: 40,
  },
  chatArea: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {
    maxWidth: "80%",
    marginBottom: 10,
    width: 179,
    height: 69,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    padding: 10,
  },
  sentMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#FFA500",
  },
  receivedMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#F0F0F0",
  },
  sentText: {
    color: "#fff",
  },
  receivedText: {
    color: "#000",
  },
  timeContainer: {
    marginBottom: 5,
    marginTop: -5
  },
  timeRight: {
    alignSelf: 'flex-end',

  },
  timestamp: {
    fontSize: 10,
    color: '#000',
    paddingRight: 5
  },
  dateHeader: {
    alignItems: "center",
    marginBottom: 8
  },
  dateText: {
    textAlign: "center",
    fontSize: 14,
    color: '#000',
    fontFamily: FontText.bold
  }
});

