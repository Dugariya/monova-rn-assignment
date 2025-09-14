# Monova React Native Developer Assignment

## 📌 Project Overview
This project is a recreation of the **Monova reference video UI and interaction flow**.  
It is built using **Expo Snack with React Native Web**, focusing on:

- Pixel-perfect design
- Smooth animations
- Client-side state management

The application consists of three main screens accessible via a **top tab bar**:

- **Collections** → Grid view of saved collections  
- **Outfits** → Horizontal carousel of curated outfits  
- **Items** → Scrollable grid of individual clothing items with interactive filters  

---

## 🚀 Deliverables
- **Expo Snack URL:** https://snack.expo.dev/@dugariya/monova-rn-assignment  
- **GitHub Repository:** https://github.com/Dugariya/monova-rn-assignment

---

## 🛠 How to Run

### Clone the repository
```bash
git clone https://github.com/Dugariya/monova-rn-assignment.git
cd monova-rn-assignment

Install dependencies
npm install

Run the project
npm start


Alternatively, you can run the project directly from the provided Expo Snack URL.
✅ Replicated Features & Interactions
Items Screen

Grid/List of items with images and mocked details

Filter chips that update the item grid in real time when tapped

Active-filter pills with distinct styles (background + text color change)

Empty placeholder view when no items match filters

Outfits & Collections Screens

Outfits: Horizontally scrollable carousel of outfit cards

Each card shows multiple item images, title, and tags

Smooth carousel transition with snapping effect

Collections: Grid of collection cards with an "Add New" button

🏗 Component Structure & State Management

App.tsx → Manages top-level tab navigation (react-native-tab-view) and "Saved" screen header

ItemsScreen.tsx, OutfitsScreen.tsx, CollectionsScreen.tsx → Screen-specific logic & UI

data.ts → Mocked JSON data (items, outfits, collections)

styles.ts → Centralized global styles, colors, and fonts

State Management:

useState & useEffect used for handling UI states

Example: On ItemsScreen, activeFilters state is tracked, and useEffect filters items whenever this array changes

⚡ Assumptions & Limitations

Backend Logic: Data is mocked (no API fetching or persistence)

Filter Logic: Simple string match (not complex tag/enums-based filtering)

Navigation: Only tab/stack navigation within "Saved" screen (no full app navigation)

Image Sourcing: Images are hosted via temporary services (e.g., ibb.co)

🎨 Animations & Interactions

Implemented using react-native-reanimated:

Staggered Fade-in → Cards fade in with delay (using FadeInUp based on index)

Horizontal Carousel → Smooth FlatList scrolling with snapToInterval & decelerationRate="fast"

Micro-interactions → Filter chips provide immediate visual feedback (active state styling)

