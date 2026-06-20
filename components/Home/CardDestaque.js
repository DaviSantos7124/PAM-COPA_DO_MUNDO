import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardDestaque({
  time1,
  time2,
  bandeira1,
  bandeira2,
  hora,
  data,
  trofeu,
}) {
  return (
    <View style={styles.card}>
      <View>
        <View style={styles.tagArea}>
          <Ionicons name="calendar-outline" size={17} color="#D9A900" />

          <Text style={styles.tag}>PRÓXIMO JOGO</Text>
        </View>

        <Text style={styles.jogo}>
          {time1} x {time2}
        </Text>

        <View style={styles.info}>
          <Image source={{ uri: bandeira1 }} style={styles.bandeira} />

          <View style={styles.horaArea}>
            <Text style={styles.hora}>{hora}</Text>

            <Text style={styles.data}>{data}</Text>
          </View>

          <Image source={{ uri: bandeira2 }} style={styles.bandeira} />
        </View>
      </View>

      <Image source={trofeu} style={styles.trofeu} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#003F25',
    borderRadius: 20,
    marginTop: 28,
    padding: 20,
    minHeight: 150,
    overflow: 'hidden',
  },

  tagArea: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  tag: {
    color: '#D9A900',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 13,
  },

  jogo: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 15,
    width: 220,
  },

  info: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },

  bandeira: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },

  horaArea: {
    marginHorizontal: 16,
    alignItems: 'center',
  },

  hora: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  data: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },

  trofeu: {
    width: 100,
    height: 145,
    resizeMode: 'contain',
    position: 'absolute',
    right: 12,
    top: 30,
  },
});
