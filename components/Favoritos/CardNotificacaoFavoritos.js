import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardNotificacaoFavoritos({ onPress }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconArea}>
        <Ionicons name="notifications-outline" size={32} color="#006B3F" />
      </View>

      <View style={styles.info}>
        <Text style={styles.titulo}>Não perca nenhum jogo!</Text>

        <Text style={styles.texto}>
          Ative as notificações para receber lembretes dos seus jogos favoritos.
        </Text>
      </View>

      <TouchableOpacity style={styles.botao} onPress={onPress}>
        <Ionicons name="notifications-outline" size={20} color="#fff" />
        <Text style={styles.botaoTexto}>Ativar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginTop: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconArea: {
    width: 62,
    height: 62,
    borderRadius: 35,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  info: {
    flex: 1,
  },

  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },

  texto: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },

  botao: {
    backgroundColor: '#006B3F',
    borderRadius: 13,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 6,
  },
});