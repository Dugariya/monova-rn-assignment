// App.tsx
import * as React from 'react';
import { View, StyleSheet, useWindowDimensions, Text } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { globalStyles, COLORS } from './global/styles'; // Import styles

import ItemsScreen from './components/ItemsScreen';
import OutfitsScreen from './components/OutfitsScreen';
import CollectionsScreen from './components/CollectionsScreen';

const renderScene = SceneMap({
  collections: CollectionsScreen,
  outfits: OutfitsScreen,
  items: ItemsScreen,
});

export default function App() {
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(2); // Start on the 'Items' tab
  const [routes] = React.useState([
    { key: 'collections', title: 'Collections' },
    { key: 'outfits', title: 'Outfits' },
    { key: 'items', title: 'Items' },
  ]);

  const renderTabBar = (props) => (
    <TabBar
      {...props}
      indicatorStyle={{ backgroundColor: COLORS.black }}
      style={{ backgroundColor: COLORS.black }}
      renderLabel={({ route, focused }) => (
        <Text style={{ color: focused ? COLORS.black : COLORS.mediumGray, margin: 8, fontWeight: 'bold' }}>
          {route.title}
        </Text>
      )}
    />
  );

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.header}>Saved</Text>
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
        renderTabBar={renderTabBar}
      />
    </View>
  );
}