import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';

export default function WardrobeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Wardrobe</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
  title: { fontSize: 28, fontWeight: '700', color: COLORS.text },
});
