import React from 'react';
import { Dimensions, FlatList, StyleSheet, Text } from 'react-native';
import { Item, Outfit } from '../data/data';
import { Filter } from '../hooks/useFilters';
import CollectionCard from './CollectionCard';
import ItemCard from './ItemCard';

const { width } = Dimensions.get('window');

interface ContentRendererProps {
  activeTab: string;
  filteredItems: Item[];
  filteredCollections: Outfit[];
  outfits: Outfit[];
  activeFilters: Filter[];
  activeTags: string[];
  onRemoveFilter: (type: Filter['type'], value: string) => void;
  onRemoveTag: (tagId: string) => void;
  tagOptions: Array<{ id: string; name: string; icon: string }>;
}

const ContentRenderer: React.FC<ContentRendererProps> = ({
  activeTab,
  filteredItems,
  filteredCollections,
  outfits,
  activeFilters,
  activeTags,
  onRemoveFilter,
  onRemoveTag,
  tagOptions,
}) => {
  const renderItem = ({ item }: { item: Item }) => <ItemCard item={item} />;
  const renderOutfit = ({ item }: { item: Outfit }) => <CollectionCard item={item} />;
  const renderCollection = ({ item }: { item: Outfit }) => <CollectionCard item={item} />;

  switch (activeTab) {
    case 'Items':
      return (
        <FlatList
          key="items-2-columns"
          data={filteredItems}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        />
      );

    case 'Outfits':
      return (
        <FlatList
          key="outfits-horizontal"
          data={outfits}
          renderItem={renderOutfit}
          keyExtractor={item => item.id}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          snapToInterval={width - 60}
          decelerationRate="fast"
          contentContainerStyle={styles.list}
        />
      );

    case 'Collections':
      return (
        <FlatList
          key="collections-single"
          data={filteredCollections}
          renderItem={renderCollection}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No collections found</Text>}
        />
      );

    default:
      return null;
  }
};

const styles = StyleSheet.create({
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 20 },
});

export default ContentRenderer;
