import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ContentRenderer from '../components/ContentRenderer';
import CustomTopBar from '../components/CustomTopBar';
import FilterBar from '../components/FilterBar';
import TagFilter from '../components/TagFilter';
import { useFilters } from '../hooks/useFilters';
import { collections, items } from '../data/data';
import colors from '../styles/colors';

const tagOptions = [
  { id: 'add-new', name: 'Add new', icon: '+' },
  { id: 'work', name: 'Work', icon: '💼' },
  { id: 'leisure', name: 'Leisure', icon: '⭐' },
  { id: 'des', name: 'Description', icon: '❤️' },
];

const SaveScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Items');
  const [activeFilter, setActiveFilter] = useState('Type');
  
  const {
    activeFilters,
    activeTags,
    setActiveTags,
    addFilter,
    removeFilter,
    filteredItems,
    filteredCollections,
  } = useFilters(items, collections);

  const handleRemoveTag = (tagId: string) => {
    setActiveTags(activeTags.filter(t => t !== tagId));
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <CustomTopBar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {activeTab === 'Collections' && (
          <TagFilter 
            activeTags={activeTags}
            setActiveTags={setActiveTags}
          />
        )}
        
        {activeTab === 'Items' && (
          <FilterBar 
            activeFilter={activeFilter} 
            setActiveFilter={setActiveFilter}
            onFilterSelect={addFilter}
            removeFilter={removeFilter}
            activeFilters={activeFilters}
          />
        )}
      </View>

      <View style={styles.contentSection}>
        <ContentRenderer
          activeTab={activeTab}
          filteredItems={filteredItems}
          filteredCollections={filteredCollections}
          outfits={collections}
          activeFilters={activeFilters}
          activeTags={activeTags}
          onRemoveFilter={removeFilter}
          onRemoveTag={handleRemoveTag}
          tagOptions={tagOptions}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.backgroundLight,
  },
  headerSection: {
    paddingTop: 10,
  },
  contentSection: {
    flex: 1,
  },
});

export default SaveScreen;
