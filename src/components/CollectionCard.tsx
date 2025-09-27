import { Fontisto } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { Animated, Dimensions, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Outfit } from '../data/data';
import colors from '../styles/colors';

interface CollectionCardProps {
  item: Outfit;
}

const { width } = Dimensions.get('window');
const cardWidth = width - 32;

const CollectionCard: React.FC<CollectionCardProps> = ({ item }) => {
  const anim = React.useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.spring(anim, { 
      toValue: 1, 
      friction: 7, 
      useNativeDriver: true 
    }).start();
  }, [item.id]);

  return (
    <Animated.View
      style={[
        styles.collectionCard,
        { 
          transform: [{ scale: anim }],
          width: cardWidth,
        },
      ]}
    >
      <View style={styles.itemsGrid}>
        <View style={[styles.itemSlot, styles.topLeft]}>
          <Image 
            source={{ uri: item.top.imageUrl }} 
            style={styles.itemImage} 
            resizeMode="contain"
          />
        </View>
        
        <View style={[styles.itemSlot, styles.topRight]}>
          {item.outerwear ? (
            <Image 
              source={{ uri: item.outerwear.imageUrl }} 
              style={styles.itemImage} 
              resizeMode="contain"
            />
          ) : (
            <View style={styles.placeholder} />
          )}
        </View>
        
        <View style={[styles.itemSlot, styles.bottomLeft]}>
          <Image 
            source={{ uri: item.bottom.imageUrl }} 
            style={styles.itemImage} 
            resizeMode="contain"
          />
        </View>
        
        <View style={[styles.itemSlot, styles.bottomRight]}>
          <Image 
            source={{ uri: item.footwear.imageUrl }} 
            style={styles.itemImage} 
            resizeMode="contain"
          />
        </View>
      </View>
      
      <TouchableOpacity style={styles.bookmarkButton} activeOpacity={.9}>
      <Fontisto name="favorite" size={30} color="gray" />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  collectionCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom:16
  },
  collectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  itemsGrid: {
    width: '100%',
    aspectRatio: 1,
    position: 'relative',
    marginBottom: 12,
  },
  itemSlot: {
    position: 'absolute',
    backgroundColor: colors.backgroundSection,
    borderRadius: 12,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(244, 244, 244, 1)',
    borderRadius: 62/2,
    width: 62,
    height: 62,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  bookmarkIcon: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  topLeft: {
    top: 0,
    left: 0,
    width: '48%',
    height: '48%',
  },
  topRight: {
    top: 0,
    right: 0,
    width: '48%',
    height: '48%',
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    width: '48%',
    height: '48%',
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    width: '48%',
    height: '48%',
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.backgroundDisabled,
    borderRadius: 8,
  },
  tags: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'center' 
  },
  tag: { 
    backgroundColor: colors.backgroundPillHover, 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 12, 
    margin: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },
});

export default CollectionCard;
