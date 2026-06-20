import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardCategoria({ icon, titulo, ativo, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.card, ativo && styles.cardAtivo]}
      onPress={onPress}
    >
      <Ionicons
        name={icon}
        size={24}
        color={ativo ? '#fff' : '#006B3F'}
      />

      <Text style={[styles.titulo, ativo && styles.tituloAtivo]}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 95,
    height: 75,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  cardAtivo: {
    backgroundColor: '#006B3F',
    borderColor: '#006B3F',
  },

  titulo: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#006B3F',
  },

  tituloAtivo: {
    color: '#fff',
  },
});