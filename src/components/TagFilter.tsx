import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import colors from '../styles/colors';

interface TagFilterProps {
  activeTags: string[];
  setActiveTags: (tags: string[]) => void;
}

const tagOptions = [
  { id: 'add-new', name: 'Add new', icon: '+' },
  { id: 'work', name: 'Work', icon: '💼' },
  { id: 'leisure', name: 'Leisure', icon: '⭐' },
  { id: 'des', name: 'Description', icon: '❤️' },
];

const TagFilter: React.FC<TagFilterProps> = ({ activeTags, setActiveTags }) => {
  const toggleTag = (tagId: string) => {
    if (tagId === 'add-new') {
      return;
    }
    
    if (activeTags.includes(tagId)) {
      setActiveTags(activeTags.filter(tag => tag !== tagId));
    } else {
      setActiveTags([...activeTags, tagId]);
    }
  };

  return (
    <View style={styles.scrollView}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        bounces={false}
        alwaysBounceHorizontal={false}
      >
        {tagOptions.map(tag => (
          <TouchableOpacity
            key={tag.id}
            style={[
              styles.tag,
              activeTags.includes(tag.id) ? styles.activeTag : null,
              tag.id === 'add-new' ? styles.addNewTag : null
            ]}
            onPress={() => toggleTag(tag.id)}
          >
            <Text style={[
              styles.tagIcon,
              tag.id === 'add-new' ? styles.addNewIcon : null
            ]}>
              {tag.icon}
            </Text>
            <Text style={[
              styles.tagText,
              activeTags.includes(tag.id) ? styles.activeTagText : null,
              tag.id === 'add-new' ? styles.addNewText : null
            ]}>
              {tag.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    height: 60,
  },
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    minHeight: 60,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: colors.backgroundLight,
    borderWidth: 1,
    borderColor: colors.backgroundLight,
    flexShrink: 0,
    minHeight: 36,
  },
  activeTag: {
    backgroundColor: colors.backgroundCard,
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
  addNewTag: {
    borderStyle: 'dashed',
    borderColor: colors.borderMedium,
    backgroundColor: 'transparent',
  },
  tagIcon: {
    fontSize: 16,
    marginRight: 6,
    lineHeight: 16,
  },
  addNewIcon: {
    fontSize: 18,
    color: colors.textTertiary,
    lineHeight: 18,
  },
  tagText: {
    fontSize: 14,
    color: colors.textTertiary,
    fontWeight: '500',
    lineHeight: 16,
  },
  activeTagText: {
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  addNewText: {
    color: colors.textTertiary,
  },
});

export default TagFilter;
