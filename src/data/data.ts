export interface Item {
  id: string;
  name: string;
  category: string;
  color: string;
  style: string;
  mood?: string;
  imageUrl: string;
}

export interface Outfit {
  id: string;
  title: string;
  tags: string[];
  top: Item;
  bottom: Item;
  footwear: Item;
  outerwear?: Item;
}

export const items: Item[] = [
  { 
    id: '1', 
    name: 'Knot Detail Crop', 
    category: 'Top', 
    color: 'Black', 
    style: 'Crop', 
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '2', 
    name: 'High Waisted Jeans', 
    category: 'Bottom', 
    color: 'Blue', 
    style: 'Denim', 
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '3', 
    name: 'Brown Sandals', 
    category: 'Footwear', 
    color: 'Brown', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '4', 
    name: 'Button Down Shirt', 
    category: 'Top', 
    color: 'White', 
    style: 'Formal', 
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '5', 
    name: 'Chinos', 
    category: 'Bottom', 
    color: 'Khaki', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1506629905607-d9d36b10bb0e?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '6', 
    name: 'White Sneakers', 
    category: 'Footwear', 
    color: 'White', 
    style: 'Sporty', 
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '7', 
    name: 'Green Crop Top', 
    category: 'Top', 
    color: 'Green', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '8', 
    name: 'Black Skirt', 
    category: 'Bottom', 
    color: 'Black', 
    style: 'Formal', 
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '9', 
    name: 'Black Boots', 
    category: 'Footwear', 
    color: 'Black', 
    style: 'Winter', 
    imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '10', 
    name: 'Grey Jacket', 
    category: 'Outerwear', 
    color: 'Grey', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '11', 
    name: 'Light Blue Blouse', 
    category: 'Top', 
    color: 'Light Blue', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '12', 
    name: 'White Wide Leg Pants', 
    category: 'Bottom', 
    color: 'White', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1506629905607-d9d36b10bb0e?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '13', 
    name: 'Brown Bucket Bag', 
    category: 'Outerwear', 
    color: 'Brown', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '14', 
    name: 'Black Formal Pants', 
    category: 'Bottom', 
    color: 'Black', 
    style: 'Formal', 
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '15', 
    name: 'Black Loafers', 
    category: 'Footwear', 
    color: 'Black', 
    style: 'Formal', 
    imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '16', 
    name: 'Denim Jacket', 
    category: 'Outerwear', 
    color: 'Blue', 
    style: 'Casual', 
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '17', 
    name: 'Red Midi Dress', 
    category: 'Top', 
    color: 'Red', 
    style: 'Formal', 
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop&crop=center'
  },
  { 
    id: '18', 
    name: 'Navy Blazer', 
    category: 'Outerwear', 
    color: 'Navy', 
    style: 'Formal', 
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop&crop=center'
  },
];

export const collections: Outfit[] = [
  {
    id: 'collection-1',
    title: 'Summer Essentials',
    tags: ['Casual', 'Summer', 'Leisure'],
    top: {
      id: 'top-1',
      name: 'Light Blue Blouse',
      category: 'Top',
      color: 'Light Blue',
      style: 'Casual',
      imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop&crop=center'
    },
    bottom: {
      id: 'bottom-1',
      name: 'White Wide Leg Pants',
      category: 'Bottom',
      color: 'White',
      style: 'Casual',
      imageUrl: 'https://images.unsplash.com/photo-1506629905607-d9d36b10bb0e?w=300&h=300&fit=crop&crop=center'
    },
    footwear: {
      id: 'footwear-1',
      name: 'Brown Sandals',
      category: 'Footwear',
      color: 'Brown',
      style: 'Casual',
      imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=300&fit=crop&crop=center'
    },
    outerwear: {
      id: 'outerwear-1',
      name: 'Brown Bucket Bag',
      category: 'Outerwear',
      color: 'Brown',
      style: 'Casual',
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center'
    }
  },
  {
    id: 'collection-2',
    title: 'Work Collection',
    tags: ['Formal', 'Work', 'Professional'],
    top: {
      id: 'top-2',
      name: 'White Button Shirt',
      category: 'Top',
      color: 'White',
      style: 'Formal',
      imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=300&fit=crop&crop=center'
    },
    bottom: {
      id: 'bottom-2',
      name: 'Black Formal Pants',
      category: 'Bottom',
      color: 'Black',
      style: 'Formal',
      imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop&crop=center'
    },
    footwear: {
      id: 'footwear-2',
      name: 'Black Loafers',
      category: 'Footwear',
      color: 'Black',
      style: 'Formal',
      imageUrl: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=300&h=300&fit=crop&crop=center'
    },
    outerwear: {
      id: 'outerwear-2',
      name: 'Navy Blazer',
      category: 'Outerwear',
      color: 'Navy',
      style: 'Formal',
      imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop&crop=center'
    }
  },
  {
    id: 'collection-3',
    title: 'Weekend Vibes',
    tags: ['Casual', 'Relaxed', 'Comfort'],
    top: items[6], // Green Crop Top
    bottom: items[1], // High Waisted Jeans
    footwear: items[5], // White Sneakers
    outerwear: items[9] // Grey Jacket
  },
  {
    id: 'collection-4',
    title: 'Date Night',
    tags: ['Elegant', 'Evening', 'Romantic'],
    top: {
      id: 'top-4',
      name: 'Red Midi Dress',
      category: 'Top',
      color: 'Red',
      style: 'Formal',
      imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop&crop=center'
    },
    bottom: items[8], // Black Skirt (as layering piece)
    footwear: items[9], // Black Boots
    outerwear: {
      id: 'outerwear-4',
      name: 'Denim Jacket',
      category: 'Outerwear',
      color: 'Blue',
      style: 'Casual',
      imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop&crop=center'
    }
  },
  {
    id: 'collection-5',
    title: 'Street Style',
    tags: ['Trendy', 'Urban', 'Cool'],
    top: items[0], // Knot Detail Crop
    bottom: items[1], // High Waisted Jeans
    footwear: items[6], // White Sneakers
    outerwear: items[16] // Denim Jacket
  },
  {
    id: 'collection-6',
    title: 'Minimalist',
    tags: ['Simple', 'Clean', 'Modern'],
    top: items[3], // Button Down Shirt
    bottom: items[4], // Chinos
    footwear: items[5], // White Sneakers
    outerwear: items[9] // Grey Jacket
  }
];

export const filterOptions = {
  type: ['Top', 'Bottom', 'Footwear', 'Outerwear'],
  style: ['Crop', 'Denim', 'Casual', 'Formal', 'Sporty', 'Winter'],
  mood: ['Happy', 'Relaxed', 'Energetic', 'Professional', 'Romantic'],
  color: ['Black', 'Blue', 'Brown', 'White', 'Khaki', 'Green', 'Grey', 'Light Blue', 'Red', 'Navy'],
};
