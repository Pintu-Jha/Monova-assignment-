import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Filter } from '../hooks/useFilters';
import colors from '../styles/colors';

interface ActiveFilterPillsProps {
  filters: Filter[];
  onRemoveFilter: (type: Filter['type'], value: string) => void;
}

const ActiveFilterPills: React.FC<ActiveFilterPillsProps> = ({ 
  filters, 
  onRemoveFilter 
}) => {
  if (filters.length === 0) return null;

  return (
    <View style={styles.container}>
      {filters.map(filter => (
        <View key={`${filter.type}-${filter.value}`} style={styles.pill}>
          <Text style={styles.pillText}>{filter.value}</Text>
          <TouchableOpacity onPress={() => onRemoveFilter(filter.type, filter.value)}>
            <Text style={styles.pillClose}>×</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginBottom: 16, 
    paddingHorizontal: 16 
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundPill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  pillText: { color: colors.black },
  pillClose: { color: colors.black, marginLeft: 4, fontSize: 16 },
});

export default ActiveFilterPills;
