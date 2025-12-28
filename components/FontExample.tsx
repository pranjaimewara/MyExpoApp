/**
 * Example component demonstrating how to use the integrated fonts
 * Both local and Google Fonts are available after app launch
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { fontFamilies, getInterFontFamily } from '@/constants/fonts';

export function FontExample() {
  return (
    <View style={styles.container}>
      {/* Using font family names directly */}
      <Text style={[styles.title, { fontFamily: fontFamilies.InterBold }]}>
        Inter Bold (Local/Google Font)
      </Text>

      {/* Using the helper function */}
      <Text style={[styles.subtitle, { fontFamily: getInterFontFamily('semiBold') }]}>
        Inter SemiBold (Helper Function)
      </Text>

      {/* Different font weights */}
      <Text style={[styles.text, { fontFamily: fontFamilies.InterRegular }]}>
        Regular Weight - {fontFamilies.InterRegular}
      </Text>

      <Text style={[styles.text, { fontFamily: fontFamilies.InterMedium }]}>
        Medium Weight - {fontFamilies.InterMedium}
      </Text>

      <Text style={[styles.text, { fontFamily: fontFamilies.InterSemiBold }]}>
        SemiBold Weight - {fontFamilies.InterSemiBold}
      </Text>

      <Text style={[styles.text, { fontFamily: fontFamilies.InterBold }]}>
        Bold Weight - {fontFamilies.InterBold}
      </Text>

      {/* Using in StyleSheet */}
      <Text style={styles.exampleText}>
        This text uses a pre-defined style with Inter font
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    marginBottom: 10,
    color: '#000',
  },
  subtitle: {
    fontSize: 22,
    marginBottom: 15,
    color: '#333',
  },
  text: {
    fontSize: 16,
    marginBottom: 8,
    color: '#666',
  },
  exampleText: {
    fontSize: 18,
    marginTop: 20,
    fontFamily: getInterFontFamily('medium'),
    color: '#000',
  },
});



