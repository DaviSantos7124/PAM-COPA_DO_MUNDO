import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardPartida({
  grupo,
  pais1,
  pais2,
  bandeira1,
  bandeira2,
  hora,
  data,
  onPress,
  onFavoritar,
  favorito,
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.grupo}>{grupo}</Text>

      <View style={styles.conteudo}>
        <View style={styles.time}>
          {bandeira1 && <Image source={{ uri: bandeira1 }} style={styles.bandeira} />}
          <Text style={styles.nomePais} numberOfLines={1}>
            {pais1}
          </Text>
        </View>

        <View style={styles.meio}>
          <Text style={styles.vs}>VS</Text>

          <View style={styles.horaArea}>
            <Ionicons name="time-outline" size={14} color="#006B3F" />
            <Text style={styles.hora}>{hora}</Text>
          </View>

          <Text style={styles.data}>{data}</Text>
        </View>

        <View style={styles.time}>
          {bandeira2 && <Image source={{ uri: bandeira2 }} style={styles.bandeira} />}
          <Text style={styles.nomePais} numberOfLines={1}>
            {pais2}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.favorito}
          onPress={(event) => {
            event.stopPropagation();
            onFavoritar();
          }}
        >
          <Ionicons
            name={favorito ? 'bookmark' : 'bookmark-outline'}
            size={25}
            color="#006B3F"
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  grupo: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 18,
    textTransform: 'uppercase',
  },

  conteudo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  time: {
    flex: 1,
    alignItems: 'center',
  },

  bandeira: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: 8,
  },

  nomePais: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    maxWidth: 90,
  },

  meio: {
    width: 80,
    alignItems: 'center',
  },

  vs: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },

  horaArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  hora: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 4,
  },

  data: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },

  favorito: {
    width: 35,
    alignItems: 'flex-end',
  },
});