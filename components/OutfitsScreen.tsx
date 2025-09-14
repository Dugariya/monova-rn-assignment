// OutfitsScreen.tsx
import * as React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Dimensions } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { OUTFITS, ITEMS } from '../public/data';
import { COLORS, FONTS, SIZES, globalStyles } from '../global/styles'; // Import styles

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const CARD_MARGIN = width * 0.05;

const getItemById = (id: string) => ITEMS.find(item => item.id === id);

const OutfitCard = ({ outfit }) => {
  const outfitItems = outfit.items.map(id => getItemById(id)).filter(Boolean);

  return (
    <Animated.View entering={FadeIn.delay(200)} style={styles.outfitCard}>
      <View style={styles.imagesContainer}>
        {outfitItems.map((item, index) => (
          <Image
            key={index}
            source={{ uri: item.image }}
            style={styles.outfitImage}
          />
        ))}
      </View>
      <Text style={styles.outfitTitle}>{outfit.title}</Text>
      <View style={styles.tagContainer}>
        {outfit.tags.map((tag, index) => (
          <View key={index} style={styles.tagChip}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );
};

export default function OutfitsScreen() {
  return (
    <View style={globalStyles.container}>
      <FlatList
        data={OUTFITS}
        renderItem={({ item }) => <OutfitCard outfit={item} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_MARGIN * 2}
        decelerationRate="fast"
        contentContainerStyle={styles.flatListContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flatListContainer: {
    paddingVertical: 20,
    paddingHorizontal: CARD_MARGIN,
  },
  outfitCard: {
    width: CARD_WIDTH,
    marginHorizontal: CARD_MARGIN,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: 15,
    ...globalStyles.cardShadow,
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  outfitImage: {
    width: '48%',
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: 'cover',
  },
  outfitTitle: {
    ...FONTS.title,
    fontSize: 20,
    marginBottom: 5,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagChip: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 5,
    marginBottom: 5,
  },
  tagText: {
    ...FONTS.smallText,
    color: COLORS.darkGray,
  },
});