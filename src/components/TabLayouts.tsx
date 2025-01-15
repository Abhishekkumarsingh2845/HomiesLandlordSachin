import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Color } from '../utils/colors';

const TabLayouts = () => {
  const [selectedTab, setSelectedTab] = useState<string>('Complaints');
  const tabs: string[] = ['Complaints', 'Rooms', 'ResolvedComplaints'];

  const handleTabChange = (tab: string) => {
    setSelectedTab(tab);
  };

  return (
    <View style={styles.tabsContainer}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={styles.tab}
          onPress={() => handleTabChange(tab)}
        >
          <Text
            style={[
              styles.tabText,
              { color: selectedTab === tab ? '#FFB83A' : '#4E4B66' },
            ]}
          >
            {tab === 'Complaints'
              ? 'Overview'
              : tab === 'Rooms'
              ? 'Rooms'
              : 'Food'}
          </Text>
          <View
            style={
              selectedTab === tab ? styles.selectedLine : styles.unselectedLine
            }
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 17,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedLine: {
    marginTop: 8,
    height: 3,
    width: '100%',
    backgroundColor: '#FFB83A',
    borderRadius: 1.5,
  },
  unselectedLine: {
    marginTop: 8,
    height: 3,
    width: '100%',
    backgroundColor:'#F5F5F5',
  },
});

export default TabLayouts;
