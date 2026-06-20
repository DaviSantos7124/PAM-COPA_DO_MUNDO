import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardConfronto({
  pais1,
  pais2,
  bandeira1,
  bandeira2,
  placar,
  data,
  competicao,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.time}>
        <Image
          source={{ uri: bandeira1 }}
          style={styles.bandeira}
        />

        <Text style={styles.nome}>
          {pais1}
        </Text>
      </View>

      <View style={styles.meio}>
        <Text style={styles.placar}>
          {placar}
        </Text>

        <Text style={styles.data}>
          {data}
        </Text>

        <Text style={styles.competicao}>
          {competicao}
        </Text>
      </View>

      <View style={styles.time}>
        <Text style={styles.nome}>
          {pais2}
        </Text>

        <Image
          source={{ uri: bandeira2 }}
          style={styles.bandeira}
        />
      </View>

      <Ionicons
        name="chevron-forward"
        size={22}
        color="#111827"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  time: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  bandeira: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },

  nome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginHorizontal: 10,
    flexShrink: 1,
  },

  meio: {
    alignItems: 'center',
    marginHorizontal: 10,
  },

  placar: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
  },

  data: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },

  competicao: {
    fontSize: 12,
    color: '#6B7280',
  },
});