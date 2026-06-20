import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardInfoJogo({
  icon,
  titulo,
  valor,
  subtitulo,
}) {
  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={26}
        color="#006B3F"
      />

      <Text style={styles.titulo}>
        {titulo}
      </Text>

      <Text style={styles.valor}>
        {valor}
      </Text>

      <Text style={styles.subtitulo}>
        {subtitulo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
  },

  titulo: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: 'bold',
    marginTop: 8,
    textTransform: 'uppercase',
  },

  valor: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 5,
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 3,
    textAlign: 'center',
  },
});