import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardFavorito({
  pais1,
  pais2,
  bandeira1,
  bandeira2,
  hora,
  data,
  grupo,
  onRemover,
  onPress,
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.time}>
        <Image source={{ uri: bandeira1 }} style={styles.bandeira} />
        <Text style={styles.nomePais} numberOfLines={1}>
          {pais1}
        </Text>
      </View>

      <View style={styles.meio}>
        <Text style={styles.vs}>VS</Text>

        <View style={styles.horaArea}>
          <Ionicons name="time-outline" size={15} color="#006B3F" />
          <Text style={styles.hora}>{hora}</Text>
        </View>

        <Text style={styles.data}>{data}</Text>

        <View style={styles.grupoBox}>
          <Text style={styles.grupoTexto}>{grupo}</Text>
        </View>
      </View>

      <View style={styles.time}>
        <Image source={{ uri: bandeira2 }} style={styles.bandeira} />
        <Text style={styles.nomePais} numberOfLines={1}>
          {pais2}
        </Text>
      </View>

      <TouchableOpacity style={styles.lixeira} onPress={onRemover}>
        <Ionicons name="trash-outline" size={22} color="#006B3F" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  time: {
    width: '23%',
    alignItems: 'center',
  },

  bandeira: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },

  nomePais: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginTop: 7,
  },

  meio: {
    width: '32%',
    alignItems: 'center',
  },

  vs: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },

  horaArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  hora: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 4,
  },

  data: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 4,
    fontWeight: '600',
  },

  grupoBox: {
    backgroundColor: '#EEF5F1',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 6,
  },

  grupoTexto: {
    color: '#006B3F',
    fontWeight: 'bold',
    fontSize: 11,
    textTransform: 'uppercase',
  },

  lixeira: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
});