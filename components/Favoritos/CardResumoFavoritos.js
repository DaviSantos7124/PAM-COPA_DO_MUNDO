import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardResumoFavoritos({ quantidade }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconArea}>
        <Ionicons name="star" size={34} color="#006B3F" />
      </View>

      <View style={styles.info}>
        <Text style={styles.titulo}>
          Você tem {quantidade} jogos favoritos
        </Text>

        <Text style={styles.texto}>
          Aqui estão os seus jogos salvos.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginTop: 28,
    marginBottom: 22,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconArea: {
    width: 62,
    height: 62,
    borderRadius: 35,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  info: {
    flex: 1,
  },

  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },

  texto: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
});