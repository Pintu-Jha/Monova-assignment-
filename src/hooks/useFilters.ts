import { useState } from 'react';
import { Item, Outfit } from '../data/data';

export interface Filter {
  type: 'type' | 'style' | 'mood' | 'color';
  value: string;
}

export const useFilters = (items: Item[], collections: Outfit[]) => {
  const [activeFilters, setActiveFilters] = useState<Filter[]>([]);
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const addFilter = (type: Filter['type'], value: string) => {
    if (!activeFilters.some(f => f.type === type && f.value === value)) {
      setActiveFilters([...activeFilters, { type, value }]);
    }
  };

  const removeFilter = (type: Filter['type'], value: string) => {
    setActiveFilters(activeFilters.filter(f => !(f.type === type && f.value === value)));
  };

  const filteredItems = items.filter(item =>
    activeFilters.every(filter => {
      if (filter.type === 'type') return item.category === filter.value;
      if (filter.type === 'color') return item.color === filter.value;
      if (filter.type === 'style') return item.style === filter.value;
      if (filter.type === 'mood') return item.mood === filter.value;
      return true;
    })
  );

  const filteredCollections = collections.filter(collection =>
    activeTags.length === 0 || activeTags.some(tag => {
      if (tag === 'work') return collection.tags.includes('Work');
      if (tag === 'leisure') return collection.tags.includes('Casual') || collection.tags.includes('Summer');
      if (tag === 'des') return collection.tags.includes('Formal');
      return false;
    })
  );

  return {
    activeFilters,
    activeTags,
    setActiveTags,
    addFilter,
    removeFilter,
    filteredItems,
    filteredCollections,
  };
};
