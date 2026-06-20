import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardInfoSelecao({
  icon,
  titulo,
  valor,
}) {
  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={24}
        color="#006B3F"
      />

      <View style={styles.info}>
        <Text style={styles.titulo}>
          {titulo}
        </Text>

        <Text style={styles.valor}>
          {valor}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  info: {
    marginLeft: 12,
    flex: 1,
  },

  titulo: {
    color: '#6B7280',
    fontSize: 12,
  },

  valor: {
    color: '#111827',
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 3,
  },
});