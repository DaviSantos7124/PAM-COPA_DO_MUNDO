import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { buscarUsuario } from '../services/storage';

import CardDestaque from '../components/Home/CardDestaque';
import CardJogo from '../components/Home/CardJogo';

const jogosLocais = [
  {
    id: 1,
    pais1: 'Brasil',
    pais2: 'Escócia',
    bandeira1: 'https://flagcdn.com/w320/br.png',
    bandeira2: 'https://flagcdn.com/w320/gb-sct.png',
    hora: '19:00',
    data: '24 de jun.',
  },
  {
    id: 2,
    pais1: 'Argentina',
    pais2: 'Áustria',
    bandeira1: 'https://flagcdn.com/w320/ar.png',
    bandeira2: 'https://flagcdn.com/w320/at.png',
    hora: '14:00',
    data: '22 de jun.',
  },
  {
    id: 3,
    pais1: 'França',
    pais2: 'Iraque',
    bandeira1: 'https://flagcdn.com/w320/fr.png',
    bandeira2: 'https://flagcdn.com/w320/iq.png',
    hora: '17:00',
    data: '22 de jun.',
  },
  {
    id: 4,
    pais1: 'Portugal',
    pais2: 'Uzbequistão',
    bandeira1: 'https://flagcdn.com/w320/pt.png',
    bandeira2: 'https://flagcdn.com/w320/uz.png',
    hora: '13:00',
    data: '23 de jun.',
  },
  {
    id: 5,
    pais1: 'Inglaterra',
    pais2: 'Gana',
    bandeira1: 'https://flagcdn.com/w320/gb-eng.png',
    bandeira2: 'https://flagcdn.com/w320/gh.png',
    hora: '16:00',
    data: '23 de jun.',
  },
];

export default function Home({ navigation }) {
  const [nomeUsuario, setNomeUsuario] = useState('Usuário');
  const [paisUsuario, setPaisUsuario] = useState('Não informado');
  const [jogos, setJogos] = useState([]);

  useEffect(() => {
    async function iniciarTela() {
      const usuario = await buscarUsuario();

      if (usuario) {
        setNomeUsuario(
          usuario.nomeUsuario || usuario.nomeCompleto || 'Usuário'
        );

        setPaisUsuario(usuario.pais || 'Não informado');
      }

      setJogos(jogosLocais);
    }

    iniciarTela();
  }, []);

  const jogoDestaque = jogos[0];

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
          <Image
            source={require('../assets/Aplicativo/logo2.png')}
            style={styles.logo}
          />

          <TouchableOpacity
            onPress={() => navigation.navigate('Notificacoes')}
            style={styles.iconButton}
          >
            <Ionicons name="notifications-outline" size={28} color="#111827" />
            <View style={styles.bolinha} />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>Olá, {nomeUsuario}! 👋</Text>

        <Text style={styles.subtitulo}>
          Acompanhe jogos, seleções e informações da Copa do Mundo.
        </Text>

        {jogoDestaque && (
          <CardDestaque
            time1={jogoDestaque.pais1}
            time2={jogoDestaque.pais2}
            bandeira1={jogoDestaque.bandeira1}
            bandeira2={jogoDestaque.bandeira2}
            hora={jogoDestaque.hora}
            data={jogoDestaque.data}
            trofeu={require('../assets/Home/trofeu.png')}
          />
        )}

        <View style={styles.cardEstatisticas}>
          <View style={styles.estatHeader}>
            <Ionicons name="stats-chart-outline" size={28} color="#006B3F" />
            <Text style={styles.estatTitulo}>Estatísticas</Text>
          </View>

          <View style={styles.estatLinha}>
            <InfoEstatistica titulo="Seleções" valor="48" />
            <InfoEstatistica titulo="Jogos" valor="104" />
            <InfoEstatistica titulo="Meu país" valor={paisUsuario} />
          </View>
        </View>

        <View style={styles.linhaTitulo}>
          <Text style={styles.sectionTitle}>Próximos Jogos</Text>

          <TouchableOpacity onPress={() => navigation.navigate('Jogos')}>
            <Text style={styles.verTodos}>Ver todos ›</Text>
          </TouchableOpacity>
        </View>

        {jogos.slice(1).map((item) => (
          <CardJogo
            key={item.id}
            pais1={item.pais1}
            pais2={item.pais2}
            bandeira1={item.bandeira1}
            bandeira2={item.bandeira2}
            hora={item.hora}
            data={item.data}
          />
        ))}

        <View style={styles.cardExplorar}>
          <View style={styles.calendarioIcon}>
            <Ionicons name="calendar-outline" size={30} color="#006B3F" />
          </View>

          <View style={styles.explorarInfo}>
            <Text style={styles.explorarTitulo}>Explore a Copa</Text>

            <Text style={styles.explorarTexto}>
              Veja partidas, horários, seleções e favoritos na tela de jogos.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.explorarBotao}
            onPress={() => navigation.navigate('Jogos')}
          >
            <Text style={styles.explorarBotaoTexto}>Explorar</Text>
            <Ionicons name="chevron-forward" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function InfoEstatistica({ titulo, valor }) {
  return (
    <View style={styles.estatItem}>
      <Text style={styles.estatValor} numberOfLines={1}>
        {valor}
      </Text>
      <Text style={styles.estatTexto}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  scroll: {
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 35,
  },

  fundo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    width: 175,
    height: 100,
    resizeMode: 'contain',
    marginBottom: -10,
  },

  iconButton: {
    position: 'relative',
    width: 45,
    height: 45,
    borderRadius: 30,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  bolinha: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    backgroundColor: '#006B3F',
    borderRadius: 10,
  },

  titulo: {
    fontSize: 31,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 28,
  },

  subtitulo: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    marginTop: 8,
    width: '85%',
  },

  cardEstatisticas: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginTop: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  estatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  estatTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginLeft: 10,
  },

  estatLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  estatItem: {
    width: '31%',
    backgroundColor: '#EEF5F1',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
  },

  estatValor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#006B3F',
    textAlign: 'center',
  },

  estatTexto: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },

  linhaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 28,
  },

  sectionTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#111827',
  },

  verTodos: {
    color: '#006B3F',
    fontWeight: 'bold',
    fontSize: 15,
  },

  cardExplorar: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    marginTop: 30,
    marginBottom: 25,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  calendarioIcon: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  explorarInfo: { flex: 1 },

  explorarTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },

  explorarTexto: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },

  explorarBotao: {
    backgroundColor: '#006B3F',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  explorarBotaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});