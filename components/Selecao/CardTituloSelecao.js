import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardTituloSelecao({
  numero,
  titulo,
  texto,
}) {
  return (
    <View style={styles.card}>
      <Ionicons
        name="trophy-outline"
        size={26}
        color="#006B3F"
      />

      <Text style={styles.numero}>
        {numero}
      </Text>

      <Text style={styles.titulo}>
        {titulo}
      </Text>

      <Text style={styles.texto}>
        {texto}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },

  numero: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#006B3F',
    marginTop: 4,
  },

  titulo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginTop: 4,
  },

  texto: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 5,
    lineHeight: 15,
  },
});