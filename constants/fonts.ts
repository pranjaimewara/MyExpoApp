// constants/font.ts

// Map of font keys → required files (used by useFonts)
export const fontAssets = {
  // Inter
  Inter_400Regular: require('../assets/fonts/Inter_400Regular.ttf'),
  Inter_500Medium: require('../assets/fonts/Inter_500Medium.ttf'),
  Inter_600SemiBold: require('../assets/fonts/Inter_600SemiBold.ttf'),
  Inter_700Bold: require('../assets/fonts/Inter_700Bold.ttf'),

  // OpenSans
  OpenSans_Regular: require('../assets/fonts/OpenSans-Regular.ttf'),
  OpenSans_Medium: require('../assets/fonts/OpenSans-Medium.ttf'),
  OpenSans_SemiBold: require('../assets/fonts/OpenSans-SemiBold.ttf'),
  OpenSans_Bold: require('../assets/fonts/OpenSans-Bold.ttf'),

  // Roboto
  Roboto_400Regular: require('../assets/fonts/Roboto_400Regular.ttf'),
  Roboto_500Medium: require('../assets/fonts/Roboto_500Medium.ttf'),
  Roboto_700Bold: require('../assets/fonts/Roboto_700Bold.ttf'),

  // WorkSans
  WorkSans_Regular: require('../assets/fonts/WorkSans-Regular.ttf'),
  WorkSans_Medium: require('../assets/fonts/WorkSans-Medium.ttf'),
  WorkSans_SemiBold: require('../assets/fonts/WorkSans-SemiBold.ttf'),
  WorkSans_Bold: require('../assets/fonts/WorkSans-Bold.ttf'),
};

// Friendly names to use in styles
export const fontFamilies = {
  // Inter
  InterRegular: 'Inter_400Regular',
  InterMedium: 'Inter_500Medium',
  InterSemiBold: 'Inter_600SemiBold',
  InterBold: 'Inter_700Bold',

  // OpenSans
  OpenSansRegular: 'OpenSans_Regular',
  OpenSansMedium: 'OpenSans_Medium',
  OpenSansSemiBold: 'OpenSans_SemiBold',
  OpenSansBold: 'OpenSans_Bold',

  // Roboto
  RobotoRegular: 'Roboto_400Regular',
  RobotoMedium: 'Roboto_500Medium',
  RobotoBold: 'Roboto_700Bold',

  // WorkSans
  WorkSansRegular: 'WorkSans_Regular',
  WorkSansMedium: 'WorkSans_Medium',
  WorkSansSemiBold: 'WorkSans_SemiBold',
  WorkSansBold: 'WorkSans_Bold',
};

export function getInterFontFamily(
  weight: 'regular' | 'medium' | 'semiBold' | 'bold' = 'regular'
) {
  switch (weight) {
    case 'medium':
      return fontFamilies.InterMedium;
    case 'semiBold':
      return fontFamilies.InterSemiBold;
    case 'bold':
      return fontFamilies.InterBold;
    default:
      return fontFamilies.InterRegular;
  }
}

export function getRobotoFontFamily(
  weight: 'regular' | 'medium' | 'bold' = 'regular'
) {
  switch (weight) {
    case 'medium':
      return fontFamilies.RobotoMedium;
    case 'bold':
      return fontFamilies.RobotoBold;
    default:
      return fontFamilies.RobotoRegular;
  }
}