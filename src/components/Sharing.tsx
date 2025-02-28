
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';

type SharingType = 'Double Sharing' | 'Three Sharing' | 'Five Sharing' | 'One Sharing' 

interface SharingProps {
  sharingData: any;
}


const Sharing: React.FC<SharingProps> = ({ sharingData }) => {
  const [selectedSharing, setSelectedSharing] = useState<SharingType>('');
  const [sharingOptions, setSharingOptions] = useState<any[]>([]);

  useEffect(() => {
    // Set the sharing options data from API response
    setSharingOptions(sharingData?.sharing || []);
  }, [sharingData]);
  

  const handleSharingSelection = (sharingType: SharingType): void => {
    setSelectedSharing(sharingType);
  };

  const renderSharingDetails = (sharingType: SharingType) => {
    const selectedOption = selectedSharing?.length === 0 ? sharingOptions[0] : sharingOptions.find(
      (option) => option.sharingType === selectedSharing
    );
    if (!selectedOption) return null;

    // Extract rent details
    const monthlyRent = {
      AC: selectedOption.details?.find(d => d.roomType === 'AC' && d.periodType === 'Monthly')?.amount || 0,
      nonAC: selectedOption.details?.find(d => d.roomType === 'Non AC' && d.periodType === 'Monthly')?.amount || 0,
      deposit: selectedOption.details?.find(d => d.periodType === 'Monthly')?.depositAmount || 0
    };

    const yearlyRent = {
      AC: selectedOption.details?.find(d => d.roomType === 'AC' && d.periodType === 'Yearly')?.amount || 0,
    nonAC: selectedOption.details?.find(d => d.roomType === 'Non AC' && d.periodType === 'Yearly')?.amount || 0
    };

    return (  
      <View style={styles.rentcontainer}>
        <View style={styles.rentpercontainer}>
          <View style={styles.bedsharingcontainer}>
            {sharingOptions?.map((option) => (
              <TouchableOpacity
                key={option._id}
                style={[selectedSharing === option?.sharingType && styles.selectbtnstyle]}
                onPress={() => handleSharingSelection(option?.sharingType as SharingType)}
              >
                <Text
                  style={[
                    styles.sharingtxtstyle,
                    selectedOption.sharingType === option?.sharingType ? styles.selectedtxt : styles.unselectedTxt,
                  ]}
                >
                  {option.sharingType}
                </Text>
                {selectedSharing === option?.sharingType && <View style={[styles.line, { borderBottomColor: "#D3485D" }]}></View>}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Monthly Rent Section */}
        <View style={{ marginVertical: 10, paddingHorizontal: 8 }}>
          <Text style={styles.rentperperson}>Rent per Person (Monthly)</Text>
          <View style={{ flexDirection: "row", alignItems: "center", width: "99%", justifyContent: 'space-between' }}>
            <View>
              <Text style={styles.rentperperson}>With AC</Text>
              <Text style={styles.amounttxt}>₹{monthlyRent?.AC}</Text>
            </View>
            <View>
              <Text style={styles.rentperperson}>Without AC</Text>
              <Text style={styles.amounttxt}>₹{monthlyRent?.nonAC}</Text>
            </View>
          </View>
          <View style={{ marginTop: 5 }}>
            <Text style={styles.rentperperson}>Deposit</Text>
            <Text style={styles.amounttxt}>₹{monthlyRent?.deposit}</Text>
          </View>
        </View>

        {/* Yearly Rent Section */}
        <View style={{ marginTop: 10 }}>
          <Text style={styles.rentperperson}>Rent per Person (Yearly)</Text>
          <View style={{ flexDirection: "row", alignItems: "center", width: "99%", justifyContent: 'space-between' }}>
            <View>
              <Text style={styles.rentperperson}>With AC</Text>
              <Text style={styles.amounttxt}>₹{yearlyRent?.AC}</Text>
            </View>
            <View>
              <Text style={styles.rentperperson}>Without AC</Text>
              <Text style={styles.amounttxt}>₹{yearlyRent?.nonAC}</Text>
            </View>
          </View>
        </View>

        <View style={styles.line}></View>
        <View style={styles.timecontainer}>
          <View>
            <Text style={styles.rentperperson}>Lock-in Period</Text>
            <Text>{sharingData?.lock_in_period} Months</Text>
          </View>
          <View>
            <Text style={styles.rentperperson}>Number of Rooms</Text>
            <Text>{sharingData?.rooms_in_hostel} Rooms</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* <View style={styles.bedsharingcontainer}>
        {sharingOptions.map((option) => (
          <TouchableOpacity
            key={option._id}
            style={[selectedSharing === option.sharingType && styles.selectbtnstyle]}
            onPress={() => handleSharingSelection(option.sharingType as SharingType)}
          >
            <Text
              style={[
                styles.sharingtxtstyle,
                selectedSharing === option.sharingType && styles.selectedtxt,
              ]}
            >
              {option.sharingType}
            </Text>
          </TouchableOpacity>
        ))}
      </View> */}

      {renderSharingDetails(selectedSharing)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // padding: 16,
  },
  bedsharingcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%'
  },
  selectbtnstyle: {

    // backgroundColor: 'lightgray',
  },
  sharingtxtstyle: {
    fontSize: 16,
  },
  selectedtxt: {
    fontWeight: '700',
    fontSize: 12,
    fontFamily: FontText.light,
    lineHeight: 16,
    color: '#101010',
    letterSpacing: 0.5
  },
  rentcontainer: {
    marginVertical: 10,
    backgroundColor: Color.white,
    borderRadius: 10,
    elevation: 1,
    padding: 10,

  },
  rentpercontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center"
  },
  rentperperson: {
    fontSize: 10,
    fontWeight: "500",
    fontFamily: FontText.light,
    lineHeight: 16
  },
  amounttxt: {
    fontSize: 16,
  },
  deposittxt: {
    fontSize: 14,
    color: 'gray',
  },
  line: {
    borderBottomWidth: 0.2,
    marginVertical: 10,
    backgroundColor: '#BEC1C4'
  },
  timecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lockintxt: {
    fontSize: 14,
    color: 'gray',
  },
  unselectedTxt: {
    fontFamily: FontText.regular,
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 16,
    color: '#989898'
  }
});

export default Sharing;
