import * as React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { COLLECTIONS, ITEMS } from '../public/data';
import { Feather } from '@expo/vector-icons'; // Assuming you have @expo/vector-icons installed.
import Animated, { FadeInUp } from 'react-native-reanimated';
import { COLORS, FONTS, SIZES, globalStyles } from '../global/styles'; // Import styles

const getItemById = (id: string) => ITEMS.find(item => item.id === id);

const CollectionCard = ({ collection, index }) => {
  const collectionItems = collection.items
    .slice(0, 3)
    .map(id => getItemById(id))
    .filter(Boolean);

  return (
    <Animated.View
      entering={FadeInUp.delay(100 * (index + 1))} // Staggered fade-in effect
      style={styles.cardContainer}>
      <View style={styles.collectionCard}>
        {collectionItems.map((item, imgIndex) => (
          <Image
          width={50}
          height={50}
            key={imgIndex}
            source={{ uri: item.image }}
            style={styles.collectionImage}
          />
        ))}
      </View>
      <Text style={styles.collectionName}>{collection.name}</Text>
    </Animated.View>
  );
};

const AddNewCard = () => (
  <Animated.View entering={FadeInUp} style={styles.cardContainer}>
    <TouchableOpacity style={styles.addNewCard}>
      <Feather name="plus-circle" size={24} color={COLORS.mediumGray} />
    </TouchableOpacity>
    <Text style={styles.addNewText}>Add new</Text>
  </Animated.View>
);

export default function CollectionsScreen() {
  const data = [
    { id: 'add-new', component: AddNewCard },
    ...COLLECTIONS.map(c => ({ id: c.id, component: CollectionCard, collection: c })),
  ];

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={data}
        renderItem={({ item, index }) => {
          if (item.id === 'add-new') {
            return <AddNewCard />;
          }
          return <CollectionCard collection={item.collection} index={index} />;
        }}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.flatListContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flatListContainer: {
    padding: 10,
  },
  cardContainer: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
  },
  collectionCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    overflow: 'hidden',
    width: '100%',
    aspectRatio: 1,
    ...globalStyles.cardShadow,
  },
  collectionImage: {
    width: '50%',
    height: '50%',
    resizeMode: 'cover',
  },
  collectionName: {
    ...FONTS.title,
    marginTop: 10,
  },
  addNewCard: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.mediumGray,
    borderStyle: 'dashed',
  },
  addNewText: {
    ...FONTS.title,
    color: COLORS.mediumGray,
    marginTop: 10,
  },
});