import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardJogo({
  pais1,
  pais2,
  bandeira1,
  bandeira2,
  hora,
  data,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.timeArea}>
        <Image source={{ uri: bandeira1 }} style={styles.bandeira} />

        <Text style={styles.nomePais}>{pais1}</Text>
      </View>

      <View style={styles.meio}>
        <View style={styles.horaLinha}>
          <Ionicons name="time-outline" size={15} color="#006B3F" />

          <Text style={styles.hora}>{hora}</Text>
        </View>

        <Text style={styles.data}>{data}</Text>
      </View>

      <View style={styles.timeArea}>
        <Image source={{ uri: bandeira2 }} style={styles.bandeira} />

        <Text style={styles.nomePais}>{pais2}</Text>
      </View>

      <TouchableOpacity>
        <Ionicons name="bookmark-outline" size={23} color="#006B3F" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  timeArea: {
    width: '25%',
    alignItems: 'center',
  },

  bandeira: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },

  nomePais: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111827',
  },

  meio: {
    alignItems: 'center',
    width: '28%',
  },

  horaLinha: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  hora: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 4,
  },

  data: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 3,
    fontWeight: '600',
  },
});
