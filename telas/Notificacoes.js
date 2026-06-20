import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import {
  buscarNotificacoes,
  salvarNotificacoes,
} from '../services/storage';

const notificacoesPadrao = [
  {
    titulo: 'Brasil x Escócia',
    texto: 'Jogo marcado para 24 JUN às 19:00 pela Copa do Mundo 2026.',
    tempo: 'Próximo jogo',
    icon: 'football-outline',
  },
  {
    titulo: 'Favoritos',
    texto: 'Salve seus jogos favoritos para acompanhar depois.',
    tempo: 'Dica',
    icon: 'star-outline',
  },
  {
    titulo: 'Seleções',
    texto: 'Veja informações, elenco, títulos e próximos jogos das seleções.',
    tempo: 'Novo recurso',
    icon: 'flag-outline',
  },
];

export default function Notificacoes({ navigation }) {
  const [notificacoes, setNotificacoes] = useState([]);

  useEffect(() => {
    async function carregarNotificacoes() {
      const dados = await buscarNotificacoes();

      if (dados && dados.length > 0) {
        setNotificacoes(dados);
      } else {
        setNotificacoes(notificacoesPadrao);
      }
    }

    carregarNotificacoes();
  }, []);

  async function limparNotificacoes() {
    await salvarNotificacoes([]);
    setNotificacoes([]);

    Alert.alert('Pronto', 'Notificações limpas com sucesso.');
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Aplicativo/fundo.jpeg')}
        style={styles.fundo}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={28} color="#006B3F" />
          </TouchableOpacity>

          <Text style={styles.titulo}>Notificações</Text>

          <View style={styles.espaco} />
        </View>

        <View style={styles.cardInfo}>
          <Ionicons name="notifications-outline" size={42} color="#006B3F" />

          <Text style={styles.cardTitulo}>Acompanhe a Copa</Text>

          <Text style={styles.cardTexto}>
            Aqui aparecem avisos sobre jogos, favoritos, seleções e horários importantes.
          </Text>
        </View>

        <View style={styles.linhaTitulo}>
          <Text style={styles.sectionTitle}>Recentes</Text>

          <Text style={styles.contador}>
            {notificacoes.length} aviso(s)
          </Text>
        </View>

        {notificacoes.length === 0 ? (
          <View style={styles.semNotificacao}>
            <Ionicons name="checkmark-circle-outline" size={54} color="#006B3F" />

            <Text style={styles.semTitulo}>Tudo limpo</Text>

            <Text style={styles.semTexto}>
              Você não possui notificações no momento.
            </Text>
          </View>
        ) : (
          notificacoes.map((item, index) => (
            <View key={index} style={styles.notificacao}>
              <View style={styles.iconArea}>
                <Ionicons
                  name={item.icon || 'notifications-outline'}
                  size={24}
                  color="#006B3F"
                />
              </View>

              <View style={styles.info}>
                <Text style={styles.notificacaoTitulo}>
                  {item.titulo}
                </Text>

                <Text style={styles.notificacaoTexto}>
                  {item.texto}
                </Text>

                <Text style={styles.tempo}>
                  {item.tempo || 'Agora'}
                </Text>
              </View>
            </View>
          ))
        )}

        <TouchableOpacity
          style={styles.botaoLimpar}
          onPress={limparNotificacoes}
        >
          <Ionicons name="trash-outline" size={20} color="#fff" />
          <Text style={styles.botaoTexto}>Limpar notificações</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  fundo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  scroll: {
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 50,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  botaoVoltar: {
    width: 45,
    height: 45,
    borderRadius: 30,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },

  espaco: {
    width: 45,
  },

  cardInfo: {
    backgroundColor: '#EEF5F1',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    marginBottom: 30,
  },

  cardTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#006B3F',
    marginTop: 12,
  },

  cardTexto: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },

  linhaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },

  contador: {
    fontSize: 13,
    color: '#006B3F',
    fontWeight: 'bold',
  },

  notificacao: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  iconArea: {
    width: 48,
    height: 48,
    borderRadius: 25,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  info: {
    flex: 1,
  },

  notificacaoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },

  notificacaoTexto: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
    lineHeight: 19,
  },

  tempo: {
    fontSize: 12,
    color: '#006B3F',
    fontWeight: 'bold',
    marginTop: 8,
  },

  semNotificacao: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  semTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 12,
  },

  semTexto: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },

  botaoLimpar: {
    backgroundColor: '#006B3F',
    height: 52,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    flexDirection: 'row',
    gap: 8,
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});