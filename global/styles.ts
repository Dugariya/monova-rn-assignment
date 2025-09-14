import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const COLORS = {
  background: '#FFFFFF',
  cardBackground: '#F9F9F9',
  lightGray: '#F0F0F0',
  darkGray: '#333333',
  mediumGray: '#666666',
  black: '#000000',
  white: '#FFFFFF',
};

export const SIZES = {
  windowWidth: width,
  cardWidth: width * 0.45,
  cardMargin: width * 0.025,
};

export const FONTS = {
  header: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 14,
  },
  smallText: {
    fontSize: 12,
    color: COLORS.mediumGray,
  },
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop:20
  },
  header: {
    ...FONTS.header,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  cardShadow: {
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});