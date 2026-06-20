import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardFiltro({ icon, texto, onPress }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.esquerda}>
        <Ionicons name={icon} size={22} color="#006B3F" />
        <Text style={styles.texto}>{texto}</Text>
      </View>

      <Ionicons name="chevron-down" size={20} color="#111827" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 55,
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  esquerda: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  texto: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
});