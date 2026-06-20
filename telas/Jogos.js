import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import CardFiltro from '../components/Jogos/CardFiltro';
import CardPartida from '../components/Jogos/CardPartida';

import { buscarFavoritos, salvarFavoritos } from '../services/storage';

const partidasLocais = [
  {
    id: 1,
    grupo: 'Grupo C',
    pais1: 'Brasil',
    pais2: 'Escócia',
    bandeira1: 'https://flagcdn.com/w320/br.png',
    bandeira2: 'https://flagcdn.com/w320/gb-sct.png',
    hora: '19:00',
    data: '24 JUN • QUA',
    dataCompleta: '2026-06-24',
    status: 'proximo',
  },
  {
    id: 2,
    grupo: 'Grupo C',
    pais1: 'Brasil',
    pais2: 'Haiti',
    bandeira1: 'https://flagcdn.com/w320/br.png',
    bandeira2: 'https://flagcdn.com/w320/ht.png',
    hora: '20:30',
    data: '19 JUN • SEX',
    dataCompleta: '2026-06-19',
    status: 'proximo',
  },
  {
    id: 3,
    grupo: 'Grupo J',
    pais1: 'Argentina',
    pais2: 'Áustria',
    bandeira1: 'https://flagcdn.com/w320/ar.png',
    bandeira2: 'https://flagcdn.com/w320/at.png',
    hora: '14:00',
    data: '22 JUN • SEG',
    dataCompleta: '2026-06-22',
    status: 'proximo',
  },
  {
    id: 4,
    grupo: 'Grupo I',
    pais1: 'França',
    pais2: 'Iraque',
    bandeira1: 'https://flagcdn.com/w320/fr.png',
    bandeira2: 'https://flagcdn.com/w320/iq.png',
    hora: '17:00',
    data: '22 JUN • SEG',
    dataCompleta: '2026-06-22',
    status: 'proximo',
  },
  {
    id: 5,
    grupo: 'Grupo K',
    pais1: 'Portugal',
    pais2: 'Uzbequistão',
    bandeira1: 'https://flagcdn.com/w320/pt.png',
    bandeira2: 'https://flagcdn.com/w320/uz.png',
    hora: '13:00',
    data: '23 JUN • TER',
    dataCompleta: '2026-06-23',
    status: 'proximo',
  },
  {
    id: 6,
    grupo: 'Grupo L',
    pais1: 'Inglaterra',
    pais2: 'Gana',
    bandeira1: 'https://flagcdn.com/w320/gb-eng.png',
    bandeira2: 'https://flagcdn.com/w320/gh.png',
    hora: '16:00',
    data: '23 JUN • TER',
    dataCompleta: '2026-06-23',
    status: 'proximo',
  },
];

export default function Jogos({ navigation }) {
  const [paisAtivo, setPaisAtivo] = useState('Todos');
  const [mostrarPaises, setMostrarPaises] = useState(false);
  const [favoritos, setFavoritos] = useState([]);
  const [partidas, setPartidas] = useState([]);

  useEffect(() => {
    async function iniciarTela() {
      const favs = await buscarFavoritos();
      setFavoritos(favs || []);
      setPartidas(partidasLocais);
    }

    iniciarTela();
  }, []);

  const paises = [
    'Todos',
    ...new Set(
      partidas.flatMap((jogo) => [jogo.pais1, jogo.pais2]).filter(Boolean)
    ),
  ];

  async function favoritarJogo(jogo) {
    const jaFavoritado = favoritos.some((item) => item.id === jogo.id);
    let novaLista;

    if (jaFavoritado) {
      novaLista = favoritos.filter((item) => item.id !== jogo.id);
      Alert.alert('Removido', 'Jogo removido dos favoritos.');
    } else {
      novaLista = [...favoritos, jogo];
      Alert.alert('Favoritado', 'Jogo adicionado aos favoritos.');
    }

    setFavoritos(novaLista);
    await salvarFavoritos(novaLista);
  }

  function jogoEstaFavoritado(id) {
    return favoritos.some((item) => item.id === id);
  }

  const partidasFiltradas = partidas.filter((jogo) => {
    return (
      paisAtivo === 'Todos' ||
      jogo.pais1 === paisAtivo ||
      jogo.pais2 === paisAtivo
    );
  });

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

          <TouchableOpacity onPress={() => navigation.navigate('Pesquisa')}>
            <Ionicons name="search-outline" size={28} color="#006B3F" />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>Jogos</Text>

        <Text style={styles.subtitulo}>
          Veja partidas, horários, seleções e resultados.
        </Text>

        <View style={styles.filtros}>
          <CardFiltro
            icon="flag-outline"
            texto={paisAtivo === 'Todos' ? 'País' : paisAtivo}
            onPress={() => setMostrarPaises(!mostrarPaises)}
          />

          <CardFiltro icon="calendar-outline" texto="Dia" onPress={() => {}} />
        </View>

        {mostrarPaises && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.paisesArea}
          >
            {paises.map((pais) => (
              <TouchableOpacity
                key={pais}
                style={[
                  styles.paisBotao,
                  paisAtivo === pais && styles.paisBotaoAtivo,
                ]}
                onPress={() => {
                  setPaisAtivo(pais);
                  setMostrarPaises(false);
                }}
              >
                <Text
                  style={[
                    styles.paisTexto,
                    paisAtivo === pais && styles.paisTextoAtivo,
                  ]}
                >
                  {pais}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View style={styles.linhaTitulo}>
          <Text style={styles.sectionTitle}>Partidas</Text>

          <Text style={styles.statusApi}>
            {partidasFiltradas.length} jogo(s)
          </Text>
        </View>

        {partidasFiltradas.length === 0 ? (
          <View style={styles.semJogos}>
            <Ionicons name="football-outline" size={54} color="#006B3F" />

            <Text style={styles.semJogosTitulo}>
              Nenhuma partida encontrada
            </Text>

            <Text style={styles.semJogosTexto}>
              Tente escolher outra seleção.
            </Text>
          </View>
        ) : (
          partidasFiltradas.map((item) => (
            <CardPartida
              key={item.id}
              grupo={item.grupo}
              pais1={item.pais1}
              pais2={item.pais2}
              bandeira1={item.bandeira1}
              bandeira2={item.bandeira2}
              hora={item.hora}
              data={item.data}
              favorito={jogoEstaFavoritado(item.id)}
              onFavoritar={() => favoritarJogo(item)}
              onPress={() =>
                navigation.navigate('DetalhesJogo', { jogo: item })
              }
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  fundo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  scroll: {
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 45,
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

  titulo: {
    fontSize: 31,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 20,
  },

  subtitulo: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    marginTop: 8,
    width: '88%',
  },

  filtros: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 25,
  },

  paisesArea: {
    paddingTop: 18,
    gap: 10,
  },

  paisBotao: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },

  paisBotaoAtivo: {
    backgroundColor: '#006B3F',
    borderColor: '#006B3F',
  },

  paisTexto: {
    color: '#111827',
    fontWeight: 'bold',
  },

  paisTextoAtivo: {
    color: '#fff',
  },

  linhaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#111827',
  },

  statusApi: {
    color: '#006B3F',
    fontWeight: 'bold',
    fontSize: 13,
  },

  semJogos: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  semJogosTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 12,
    textAlign: 'center',
  },

  semJogosTexto: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});