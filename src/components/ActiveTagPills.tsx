import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../styles/colors';

interface TagOption {
  id: string;
  name: string;
  icon: string;
}

interface ActiveTagPillsProps {
  activeTags: string[];
  tagOptions: TagOption[];
  onRemoveTag: (tagId: string) => void;
}

const ActiveTagPills: React.FC<ActiveTagPillsProps> = ({ 
  activeTags, 
  tagOptions, 
  onRemoveTag 
}) => {
  if (activeTags.length === 0) return null;

  return (
    <View style={styles.container}>
      {activeTags.map(tag => {
        const tagOption = tagOptions.find(t => t.id === tag);
        return (
          <View key={tag} style={styles.pill}>
            <Text style={styles.pillText}>{tagOption?.name}</Text>
            <TouchableOpacity onPress={() => onRemoveTag(tag)}>
              <Text style={styles.pillClose}>×</Text>
            </TouchableOpacity>
          </View>
        );
      })}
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

export default ActiveTagPills;
