import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function CardJogoSelecao({
  pais1,
  pais2,
  placar,
  data,
  competicao,
  bandeira1,
  bandeira2,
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

      <View style={styles.timeDireita}>
        <Text style={styles.nome}>
          {pais2}
        </Text>

        <Image
          source={{ uri: bandeira2 }}
          style={styles.bandeira}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },

  time: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  timeDireita: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  bandeira: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
    marginHorizontal: 8,
  },

  meio: {
    alignItems: 'center',
  },

  placar: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },

  data: {
    color: '#6B7280',
    fontSize: 11,
  },

  competicao: {
    color: '#6B7280',
    fontSize: 11,
  },
});