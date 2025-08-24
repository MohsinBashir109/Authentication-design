import { Dimensions, PixelRatio } from 'react-native';

// Get device's screen width and height
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base scale dimensions (based on standard design size, e.g., iPhone 11 = 375x812)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

// Function to scale width values
export const scaleWidth = (size: number): number => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

// Function to scale height values
export const scaleHeight = (size: number): number => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

// Normalize font size across devices
export const scaleFont = (size: number): number => {
  const newSize = scaleWidth(size);
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Export for easy use
export default {
  scaleWidth,
  scaleHeight,
  scaleFont,
};
