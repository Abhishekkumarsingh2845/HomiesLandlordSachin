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

interface Message {
  id: string;
  text: string;
  time: string;
  sentByMe: boolean;
}

interface sendMsgProps {
  message: string,
  sender: string,
  roomId: string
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
  // console.log("roomId", roomId, "userId", userId);
  const dispatch = useDispatch<AppDispatch>();

  const isFocus = useIsFocused()

  const getMessages = async () => {
    const response = await dispatch(ChatHistoryOfparticularGrp({
      roomId,
      userId
    })).unwrap();
    console.log("res in getMessages", JSON.stringify(response?.response));
    setMessages(response?.response?.data?.messages)
  }

  useEffect(() => {
    if(isFocus){
      getMessages();
    }
  }, [isFocus])

 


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
      socket.emit('leaveRoom', { roomId, userId });
      // socket.off('receiveMessage');

    };
  }, [roomId, userId]);


  const handleSend = () => {
    if (text.trim()) {
      const newMessage: sendMsgProps = {
        roomId: roomId,
        sender: userId,
        message: text,
      };
      socket.emit('send-msg', newMessage);
      setMessages((prevMessages) => [
        ...prevMessages,
        { ...newMessage, time: new Date().toLocaleTimeString() },
      ]);
      setText("");
    }
  };


  const renderItem = ({ item }: { item: Message }) => {
    console.log("inside itememm", item);

    return (
      <View>
        <View
          style={[
            styles.messageContainer,
            styles.sentMessage
          ]}
        >
          <Text style={styles.sentText}>
            {item.message}
          </Text>
        </View>

        <View
          style={[
            styles.timeContainer,
            styles.timeRight
          ]}
        >
          <Text style={styles.timestamp}>{item.time}</Text>
        </View>
      </View>
    );

  };


  return (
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
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        style={styles.chatArea}
        // initialNumToRender={10}
      />
      <View style={styles.inputArea}>
        <TouchableOpacity>
          <Image source={Img.emjo} style={[styles.menu, { tintColor: Color.primary }]} />
        </TouchableOpacity>
        <TextInput
          style={styles.inputs}
          placeholder="Type here......."
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity>
          <Image source={Img.md} style={[styles.menu, { tintColor: Color.primary }]} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleSend}>
          <Image source={Img.send} style={[styles.menu, { tintColor: Color.primary, marginHorizontal: 10 }]} />
        </TouchableOpacity>
      </View>

    </View >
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
    marginTop: 4,
  },
  timeRight: {
    alignSelf: 'flex-end',

  },
  timeLeft: {
    alignSelf: 'flex-start',
  },
  timestamp: {
    fontSize: 10,
    color: '#888',
  },

});

