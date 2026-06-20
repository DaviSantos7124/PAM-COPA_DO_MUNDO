import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardResultado({
  tipo,
  titulo,
  subtitulo,
  bandeira,
  icon = 'football-outline',
  onPress,
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconArea}>
        {bandeira ? (
          <Image source={{ uri: bandeira }} style={styles.bandeira} />
        ) : (
          <Ionicons name={icon} size={26} color="#006B3F" />
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.tipo}>{tipo}</Text>
        <Text style={styles.titulo} numberOfLines={1}>
          {titulo}
        </Text>
        <Text style={styles.subtitulo} numberOfLines={1}>
          {subtitulo}
        </Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color="#111827" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 15,
    marginBottom: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconArea: {
    width: 52,
    height: 52,
    borderRadius: 28,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  bandeira: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },

  info: {
    flex: 1,
  },

  tipo: {
    fontSize: 12,
    color: '#006B3F',
    fontWeight: 'bold',
    marginBottom: 3,
  },

  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitulo: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 3,
  },
});