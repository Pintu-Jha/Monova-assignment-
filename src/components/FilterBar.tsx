import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList, ScrollView } from 'react-native';
import colors from '../styles/colors';

interface FilterBarProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  onFilterSelect: (type: string, value: string) => void;
  removeFilter: (type: string, value: string) => void; 
  activeFilters: Array<{ type: string; value: string }>;
}

const filters = ['Type', 'Style', 'Mood', 'Color'];

const filterOptions = {
  Type: ['Top', 'Bottom', 'Footwear', 'Outerwear'],
  Style: ['Crop', 'Denim', 'Casual', 'Formal', 'Sporty', 'Winter'],
  Mood: ['Happy', 'Relaxed', 'Energetic'],
  Color: ['Black', 'Blue', 'Brown', 'White', 'Khaki', 'Green', 'Grey'],
};

const FilterBar: React.FC<FilterBarProps> = ({ 
  activeFilter, 
  setActiveFilter, 
  onFilterSelect, 
  removeFilter,         
  activeFilters 
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleFilterPress = (filter: string) => {
    setActiveFilter(filter);
    setShowDropdown(true);
  };

  const handleOptionSelect = (option: string) => {
    const filterType = activeFilter.toLowerCase() as 'type' | 'style' | 'mood' | 'color';

    const isSelected = activeFilters.some(f => f.type === filterType && f.value === option);

    if (isSelected) {
      removeFilter(filterType, option);  
    } else {
      onFilterSelect(filterType, option); 
    }

    setShowDropdown(false);
  };

  const renderDropdownOption = ({ item }: { item: string }) => {
    const isSelected = activeFilters.some(f => f.type === activeFilter.toLowerCase() && f.value === item);
    
    return (
      <TouchableOpacity
        style={[styles.dropdownOption, isSelected && styles.selectedOption]}
        onPress={() => handleOptionSelect(item)}
      >
        <Text style={[styles.optionText, isSelected && styles.selectedOptionText]}>
          {item}
        </Text>
        {isSelected && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        style={styles.scrollView}
        bounces={false}
        alwaysBounceHorizontal={false}
      >
        {filters.map(filter => (
          <TouchableOpacity
            key={filter}
            style={[styles.filter, activeFilter === filter ? styles.activeFilter : null]}
            onPress={() => handleFilterPress(filter)}
          >
            <Text style={[styles.filterText, activeFilter === filter ? styles.activeFilterText : null]}>
              {filter}
            </Text>
            <Text style={[styles.chevron, activeFilter === filter ? styles.activeChevron : null]}>
              ▼
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal
        visible={showDropdown}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDropdown(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowDropdown(false)}
        >
          <View style={styles.dropdownContainer}>
            <FlatList
              data={filterOptions[activeFilter as keyof typeof filterOptions]}
              renderItem={renderDropdownOption}
              keyExtractor={(item) => item}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    height: 60,
  },
  container: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
    alignItems: 'center',
    minHeight: 60,
  },
  filter: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'center',
    minWidth: 80,
  },
  activeFilter: {
    backgroundColor: colors.error,
    borderColor: colors.errorBorder,
  },
  filterText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  activeFilterText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 10,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  activeChevron: {
    color: colors.textPrimary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownContainer: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    paddingVertical: 8,
    marginHorizontal: 20,
    maxHeight: 300,
    minWidth: 200,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  dropdownOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  selectedOption: {
    backgroundColor: colors.backgroundSection,
  },
  optionText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  selectedOptionText: {
    fontWeight: '600',
    color: colors.black,
  },
  checkmark: {
    fontSize: 16,
    color: colors.textLink,
    fontWeight: 'bold',
  },
});

export default FilterBar;
