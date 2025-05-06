import {
  FlatList,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import {Color} from '../../utils/colors';
import {Img} from '../../utils/ImagePath';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FontText} from '../../utils/CustomFont';
import {useNavigation} from '@react-navigation/native';
import PrimaryBtn from '../../components/PrimaryBtn';
import {Dropdown} from 'react-native-element-dropdown';

const data = [
  {label: 'Monday', value: '1'},
  {label: 'Monday', value: '1'},
  {label: 'Monday', value: '1'},
];
const datas = [
  {label: '7:00', value: '1'},
  {label: '7:00', value: '1'},
  {label: '7:00', value: '1'},
];

const FoodAll = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  const renderLabel = () => {
    if (value || isFocus) {
      return (
        <Text style={[styles.label, isFocus && {color: 'blue'}]}>
          Dropdown label
        </Text>
      );
    }
    return null;
  };
  const truncateText = (text, limit = 30) => {
    if (text?.length > limit) {
      return text.substring(0, limit) + '...';
    }
    return text;
  };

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
                Platform.OS === 'ios' ? insets.top + 20 : insets.top + 40,
            },
          ]}>
          <TouchableOpacity
            style={{marginHorizontal: 15}}
            onPress={() => navigation.goBack()}>
            <Image source={Img.goback} style={styles.menu} />
          </TouchableOpacity>
          <Text style={styles.leadTxt}>Food Menu</Text>
        </View>
      </LinearGradient>
      <ScrollView>
        {/* Room Number Input */}
        <View style={styles.fullnm}>
          <Text style={[styles.name, {marginTop: 8}]}>Select Hostel Name</Text>
          <Dropdown
            style={[
              styles.dropdown,
              isFocus && {borderColor: 'blue'},
              {margin: 5},
            ]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={data}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={!isFocus ? 'Select Hostel Name' : '...'}
            searchPlaceholder="Search..."
            value={value}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={item => {
              setValue(item.value);
              setIsFocus(false);
            }}>
            renderCustomizedButtonChild=
            {() => (
              <Text style={styles.selectedTextStyle}>
                {truncateText(value)}
              </Text>
            )}
          </Dropdown>
        </View>

        <View style={styles.fullnm}>
          <Text style={styles.name}>Select Days</Text>
          <Dropdown
            style={[
              styles.dropdown,
              isFocus && {borderColor: 'blue'},
              {margin: 5},
            ]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={data}
            search
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder={!isFocus ? 'Monday' : '...'}
            searchPlaceholder="Search..."
            value={value}
            onFocus={() => setIsFocus(true)}
            onBlur={() => setIsFocus(false)}
            onChange={item => {
              setValue(item.value);
              setIsFocus(false);
            }}></Dropdown>
        </View>
        <View style={styles.fullnm}>
          <Text style={styles.name}>Breakfast</Text>
          <TextInput
            style={styles.input}
            placeholder="Aloo paratha + tea "
            placeholderTextColor="#737373"
          />
        </View>

        <View>
          <View style={styles.fullnm}>
            <Text style={styles.name}>Start Time</Text>
            <View
              style={[
                styles.rowContainer,
                {flexDirection: 'row'},
                {margin: 5},
              ]}>
              <Dropdown
                style={[
                  styles.dropdowns,
                  isFocus && {borderColor: '#E6E6E6'},
                  {width: 71, height: 50},
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={datas}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? '7:00' : '...'}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
              />
              <Dropdown
                style={[
                  styles.dropdowns,
                  isFocus && {borderColor: '#E6E6E6'},
                  {width: 71, height: 50, marginStart: 10},
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={datas}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? '00' : '...'}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
              />
              <Dropdown
                style={[
                  styles.dropdowns,
                  isFocus && {borderColor: '#E6E6E6'},
                  {width: 71, height: 50, marginStart: 10},
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={datas}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? 'AM' : '...'}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
              />
            </View>
          </View>
          <View style={styles.fullnm}>
            <Text style={styles.name}>End Time</Text>
            <View style={[styles.rowContainer, {flexDirection: 'row'}]}>
              <Dropdown
                style={[
                  styles.dropdowns,
                  isFocus && {borderColor: '#E6E6E6'},
                  {width: 71, height: 50},
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={datas}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? '7:30' : '...'}
                searchPlaceholder="7:30..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
              />
              <Dropdown
                style={[
                  styles.dropdowns,
                  isFocus && {borderColor: '#E6E6E6'},
                  {width: 71, height: 50, marginStart: 10},
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={datas}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? '00' : '...'}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
              />
              <Dropdown
                style={[
                  styles.dropdowns,
                  isFocus && {borderColor: '#E6E6E6'},
                  {width: 71, height: 50, marginStart: 10},
                ]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={datas}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={!isFocus ? 'AM' : '...'}
                searchPlaceholder="Search..."
                value={value}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={item => {
                  setValue(item.value);
                  setIsFocus(false);
                }}
              />
            </View>
          </View>
        </View>

        <View style={styles.fullnm}>
          <Text style={styles.name}>Lunch</Text>
          <TextInput
            style={styles.input}
            placeholder="Aloo paratha + tea "
            placeholderTextColor="#737373"
          />
        </View>
        <View style={styles.fullnm}>
          <Text style={styles.name}>Snacks</Text>
          <TextInput
            style={styles.input}
            placeholder="Aloo paratha + tea "
            placeholderTextColor="#737373"
          />
        </View>
        <View style={styles.fullnm}>
          <Text style={styles.name}>Dinner</Text>
          <TextInput
            style={styles.input}
            placeholder="Aloo paratha + tea "
            placeholderTextColor="#737373"
          />
        </View>

        <View style={{marginTop: 20}}>
          <PrimaryBtn
            txt="Save"
            destination="FoodAll"
            clr={Color.white}
            bgcolor={Color.primary}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default FoodAll;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  iconImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginRight: 16,
  },
  linearGradient: {
    height: 120,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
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
  fullnm: {
    marginVertical: 4,
    marginHorizontal: 15,
    marginTop: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: FontText.regular,
    lineHeight: 18,
    color: Color.black,
  },
  input: {
    borderWidth: 1,
    borderColor: Color.blacklow,
    borderRadius: 8,
    fontFamily: FontText.light,
    fontSize: 14,
    padding: 10,
    marginTop: 5,
    backgroundColor: '#F0F0F0',
  },
  inputs: {
    borderWidth: 1,
    borderColor: Color.blacklow,
    borderRadius: 8,
    fontFamily: FontText.light,
    fontSize: 14,
    padding: 10,
    marginTop: 5,
    height: 50,
    width: 70,
  },
  pinContainer: {
    position: 'absolute',
    right: 10,
    top: 35, // Adjusted for alignment
  },
  pinContainers: {
    position: 'absolute',
    right: 10,
    top: '50%', // Position image in the middle vertically
    transform: [{translateY: -10}], // Adjust image to vertically center
  },
  location: {
    width: 14,
    height: 20,
    resizeMode: 'contain',
  },
  images: {
    // This should only appear once in the style definition
    width: 100, // Adjust the image width as needed
    height: 100, // Adjust the image height as needed
    resizeMode: 'cover',
    borderRadius: 8, // Optional: rounded corners for the images
  },
  dottedBorderContainer: {
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
    backgroundColor: '#F0F0F0',
    height: 110,
    marginHorizontal: 15,
    padding: 5, // Optional: gives space between the border and the TextInput
  },

  rowContainer: {
    flexDirection: 'row', // Ensures the dropdowns are in a row
    alignItems: 'center', // Centers the dropdowns vertically
  },

  dropdowns: {
    height: 50,
    backgroundColor: '#FFFFFF',
    borderColor: '#E6E6E6',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  dropdown: {
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: '#F0F0F0',
  },

  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#7D7D7D',
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});
