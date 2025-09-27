import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Item } from '../data/data';
import { Fontisto } from '@expo/vector-icons';
import colors from '../styles/colors';

interface ItemCardProps {
  item: Item;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [item.id]);

  if (!item.imageUrl) return null;

  const animatedStyle = {
    opacity: anim,
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.95, 1],
        }),
      },
    ],
  };

  return (
    <Animated.View style={[styles.itemCard, animatedStyle]}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />

        <TouchableOpacity style={styles.bookmarkButton} activeOpacity={0.9}>
          <Fontisto name="favorite" size={18} color="gray" />
        </TouchableOpacity>

        <View style={styles.productInfo}>
          <View style={styles.productActions}>
            <View style={styles.colorSwatch} />
            <TouchableOpacity style={styles.cropButton}>
              <Text style={styles.cropButtonText}>Crop</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Text style={styles.itemName}>{item.name}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  itemCard: {
    flex: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: colors.backgroundCard,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemImage: {
    width: 160,
    height: 220,
    resizeMode: 'cover',
    borderRadius: 16,
    backgroundColor: colors.backgroundHover,
  },
  bookmarkButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 18,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  productInfo: {
    width: '100%',
    alignItems: 'center',
    marginTop:5
  },
  productActions: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap:6,
    marginBottom: 8,
  },
  colorSwatch: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.borderMedium,
  },
  cropButton: {
    backgroundColor: colors.backgroundDisabled,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  cropButtonText: {
    fontSize: 13,
    color: colors.textLight,
    fontWeight: '600',
  },
  itemName: {
    fontSize: 15,
    textAlign: 'center',
    color: colors.textDark,
    fontWeight: '600',
  },
});

export default ItemCard;
