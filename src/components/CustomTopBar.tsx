import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../styles/colors';

interface CustomTopBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const tabs = ['Collections', 'Outfits', 'Items'];

const CustomTopBar: React.FC<CustomTopBarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, activeTab === tab ? styles.activeTab : null]}
          onPress={() => setActiveTab(tab)}
          hitSlop={50}
        >
          <Text style={[styles.tabText, activeTab === tab ? styles.activeTabText : null]}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundLight,
    borderRadius: 100,
    padding: 4,
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth:1,
    borderColor: colors.backgroundLight,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: colors.backgroundCard,
    borderColor: colors.backgroundLight,
    shadowColor: colors.shadowLight,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tabText: {
    fontSize: 14,
    color: colors.textTertiary,
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
});

export default CustomTopBar;