import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CardConfiguracao({ titulo, children }) {
  return (
    <View>
      <Text style={styles.section}>{titulo}</Text>

      <View style={styles.card}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#006B3F',
    marginTop: 28,
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 6,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
});