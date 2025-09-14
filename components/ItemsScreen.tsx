// ItemsScreen.tsx
import * as React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { ITEMS, FILTERS } from '../public/data';
import { COLORS, FONTS, SIZES, globalStyles } from '../global/styles'; // Import styles

// Component for a single item card with animation
const ItemCard = ({ item }) => {
  return (
    <Animated.View
      entering={FadeInUp.delay(50 * Number(item.id))} // Staggered fade-in effect
      style={styles.itemCard}>
      <Image  source={{ uri: item.image }} style={styles.itemImage}/>
      <Text style={styles.itemCategory}>{item.category}</Text>
      <Text style={styles.itemName}>{item.name}</Text>
    </Animated.View>
  );
};

// Component for a single filter chip
const FilterChip = ({ filterName, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.filterChip, isSelected && styles.filterChipSelected]}>
      <Text style={[styles.filterChipText, isSelected && styles.filterChipTextSelected]}>{filterName}</Text>
    </TouchableOpacity>
  );
};

// ... (rest of the ItemsScreen component is the same)
export default function ItemsScreen() {
  const [activeFilters, setActiveFilters] = React.useState<string[]>([]);
  const [filteredItems, setFilteredItems] = React.useState(ITEMS);

  const handleFilterPress = (filterName) => {
    setActiveFilters((prevFilters) => {
      if (prevFilters.includes(filterName)) {
        return prevFilters.filter((f) => f !== filterName);
      } else {
        return [...prevFilters, filterName];
      }
    });
  };

  React.useEffect(() => {
    if (activeFilters.length === 0) {
      setFilteredItems(ITEMS);
    } else {
      const newFilteredItems = ITEMS.filter((item) =>
        activeFilters.some((filter) => {
          return (
            item.category === filter ||
            item.color === filter ||
            item.style === filter
          );
        })
      );
      setFilteredItems(newFilteredItems);
    }
  }, [activeFilters]);

  return (
    <View style={globalStyles.container}>
      {/* Filter Chips Section */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {FILTERS.map((filter) => (
          <FilterChip
            key={filter}
            filterName={filter}
            isSelected={activeFilters.includes(filter)}
            onPress={() => handleFilterPress(filter)}
          />
        ))}
      </ScrollView>

      {/* Item Grid - Now uses filteredItems */}
      <FlatList
        data={filteredItems}
        renderItem={({ item }) => <ItemCard item={item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.itemGrid}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No items match your filters.</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  filterChip: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight:8,
    minHeight:40,
    maxHeight:40,
    marginBottom:20,
    
  },
  filterChipSelected: {
    backgroundColor: COLORS.black,
  },
  filterChipText: {
    ...FONTS.text,
    color: COLORS.darkGray,
  },
  filterChipTextSelected: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  itemGrid: {
    paddingHorizontal: 10,
  },
  itemCard: {
    flex: 1,
    margin: 5,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 10,
    overflow: 'hidden',
    ...globalStyles.cardShadow,
  },
  itemImage: {
    minWidth:200,
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  itemCategory: {
    ...FONTS.smallText,
    marginTop: 8,
    paddingHorizontal: 10,
  },
  itemName: {
    ...FONTS.title,
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    ...FONTS.text,
    color: COLORS.mediumGray,
  },
});