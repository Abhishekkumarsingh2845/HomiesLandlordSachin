import React from 'react';
import { Img } from '../utils/ImagePath';
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native';
import { FontText } from '../utils/CustomFont';
import { useNavigation } from '@react-navigation/native';
import { deviceHeight } from '../utils/utli';


interface PropertyProps {
  item: any
}

const renderNoData = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: deviceHeight * 0.2 }}>
      <Text style={{ fontFamily: FontText.bold }}>No chats found</Text>
    </View>
  )
}

const Propertys = ({ item }: PropertyProps) => {
  const navigation = useNavigation();
  console.log("inside Propertys", JSON.stringify(item));

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('HomeNavigator', { screen: 'Message', params: item })}
    >
      <View style={styles.infoSection}>
        <Image source={item?.propertyImage ? { uri: item?.propertyImage } : Img.hostel} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item?.groupName}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const Groupcard = ({ chatList }) => {

  return (
    <FlatList
      data={chatList && chatList[0]?.data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Propertys item={item} />
      )}
      ListEmptyComponent={renderNoData}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginHorizontal: 15
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

  },
  image: {
    width: 45,
    height: 45,
    borderRadius: 20,
    marginRight: 12,
    resizeMode: "cover"
  },
  textContainer: {
    justifyContent: 'center',
    flex: 1,

  },
  title: {
    fontFamily: FontText.regular,
    fontSize: 14,
    color: '#000',
    justifyContent: 'center',

  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subtitle: {
    fontFamily: FontText.regular,
    fontSize: 12,
    color: '#7d7d7d',
  },
  amountContainer: {
    borderRadius: 8,
    width: 90,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 12,
    fontFamily: FontText.regular,
    color: '#ff3d00',
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Groupcard;
