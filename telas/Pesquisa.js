import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import CardCategoria from '../components/Pesquisa/CardCategoria';
import CardResultado from '../components/Pesquisa/CardResultado';

const categorias = [
  { id: 'todos', titulo: 'Todos', icon: 'apps-outline' },
  { id: 'selecoes', titulo: 'Seleções', icon: 'flag-outline' },
  { id: 'jogos', titulo: 'Jogos', icon: 'football-outline' },
  { id: 'historico', titulo: 'Histórico', icon: 'time-outline' },
];

const resultados = [
  {
    id: 1,
    tipo: 'Seleção',
    categoria: 'selecoes',
    titulo: 'Brasil',
    subtitulo: '5 títulos mundiais',
    bandeira: 'https://flagcdn.com/w320/br.png',
  },
  {
    id: 2,
    tipo: 'Seleção',
    categoria: 'selecoes',
    titulo: 'Argentina',
    subtitulo: 'Campeã da Copa do Mundo 2022',
    bandeira: 'https://flagcdn.com/w320/ar.png',
  },
  {
    id: 3,
    tipo: 'Seleção',
    categoria: 'selecoes',
    titulo: 'França',
    subtitulo: 'Campeã da Copa do Mundo 2018',
    bandeira: 'https://flagcdn.com/w320/fr.png',
  },
  {
    id: 4,
    tipo: 'Seleção',
    categoria: 'selecoes',
    titulo: 'Inglaterra',
    subtitulo: 'Campeã da Copa do Mundo 1966',
    bandeira: 'https://flagcdn.com/w320/gb-eng.png',
  },
  {
    id: 5,
    tipo: 'Seleção',
    categoria: 'selecoes',
    titulo: 'Portugal',
    subtitulo: 'Campeã da Eurocopa 2016',
    bandeira: 'https://flagcdn.com/w320/pt.png',
  },
  {
    id: 6,
    tipo: 'Seleção',
    categoria: 'selecoes',
    titulo: 'Espanha',
    subtitulo: 'Campeã da Copa do Mundo 2010',
    bandeira: 'https://flagcdn.com/w320/es.png',
  },
  {
    id: 7,
    tipo: 'Seleção',
    categoria: 'selecoes',
    titulo: 'Alemanha',
    subtitulo: '4 títulos mundiais',
    bandeira: 'https://flagcdn.com/w320/de.png',
  },
  {
    id: 8,
    tipo: 'Jogo',
    categoria: 'jogos',
    titulo: 'Brasil x Escócia',
    subtitulo: 'Copa do Mundo 2026 • 24 JUN • 19:00',
    icon: 'football-outline',
    jogo: {
      id: 1,
      grupo: 'Grupo C',
      pais1: 'Brasil',
      pais2: 'Escócia',
      bandeira1: 'https://flagcdn.com/w320/br.png',
      bandeira2: 'https://flagcdn.com/w320/gb-sct.png',
      hora: '19:00',
      data: '24 JUN • QUA',
    },
  },
  {
    id: 9,
    tipo: 'Jogo',
    categoria: 'jogos',
    titulo: 'Argentina x Áustria',
    subtitulo: 'Copa do Mundo 2026 • 22 JUN • 14:00',
    icon: 'football-outline',
    jogo: {
      id: 2,
      grupo: 'Grupo J',
      pais1: 'Argentina',
      pais2: 'Áustria',
      bandeira1: 'https://flagcdn.com/w320/ar.png',
      bandeira2: 'https://flagcdn.com/w320/at.png',
      hora: '14:00',
      data: '22 JUN • SEG',
    },
  },
  {
    id: 10,
    tipo: 'Jogo',
    categoria: 'jogos',
    titulo: 'França x Iraque',
    subtitulo: 'Copa do Mundo 2026 • 22 JUN • 17:00',
    icon: 'football-outline',
    jogo: {
      id: 3,
      grupo: 'Grupo I',
      pais1: 'França',
      pais2: 'Iraque',
      bandeira1: 'https://flagcdn.com/w320/fr.png',
      bandeira2: 'https://flagcdn.com/w320/iq.png',
      hora: '17:00',
      data: '22 JUN • SEG',
    },
  },
  {
    id: 11,
    tipo: 'Histórico',
    categoria: 'historico',
    titulo: 'Argentina 3 x 3 França',
    subtitulo: 'Final da Copa do Mundo 2022',
    icon: 'trophy-outline',
  },
  {
    id: 12,
    tipo: 'Histórico',
    categoria: 'historico',
    titulo: 'França 4 x 2 Croácia',
    subtitulo: 'Final da Copa do Mundo 2018',
    icon: 'trophy-outline',
  },
  {
    id: 13,
    tipo: 'Histórico',
    categoria: 'historico',
    titulo: 'Alemanha 1 x 0 Argentina',
    subtitulo: 'Final da Copa do Mundo 2014',
    icon: 'trophy-outline',
  },
];

export default function Pesquisa({ navigation }) {
  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('todos');

  const resultadosFiltrados = resultados.filter((item) => {
    const buscaTexto = busca.toLowerCase();

    const filtroBusca =
      item.titulo.toLowerCase().includes(buscaTexto) ||
      item.subtitulo.toLowerCase().includes(buscaTexto) ||
      item.tipo.toLowerCase().includes(buscaTexto);

    const filtroCategoria =
      categoriaAtiva === 'todos' || item.categoria === categoriaAtiva;

    return filtroBusca && filtroCategoria;
  });

  function abrirResultado(item) {
    if (item.categoria === 'selecoes') {
      navigation.navigate('Selecao', {
        selecao: {
          nome: item.titulo,
          bandeira: item.bandeira,
        },
      });
    } else if (item.categoria === 'jogos') {
      navigation.navigate('DetalhesJogo', { jogo: item.jogo });
    } else {
      navigation.navigate('Historico');
    }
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
          <Image
            source={require('../assets/Aplicativo/logo2.png')}
            style={styles.logo}
          />

          <TouchableOpacity onPress={() => navigation.navigate('Notificacoes')}>
            <Ionicons name="notifications-outline" size={28} color="#006B3F" />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>Pesquisa</Text>

        <Text style={styles.subtitulo}>
          Busque seleções, jogos, resultados e históricos.
        </Text>

        <View style={styles.inputArea}>
          <Ionicons name="search-outline" size={24} color="#6B7280" />

          <TextInput
            placeholder="Buscar jogos ou seleções..."
            style={styles.input}
            value={busca}
            onChangeText={setBusca}
          />

          {busca.length > 0 && (
            <TouchableOpacity onPress={() => setBusca('')}>
              <Ionicons name="close-circle" size={22} color="#6B7280" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.sectionTitle}>Categorias</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categorias}
        >
          {categorias.map((item) => (
            <CardCategoria
              key={item.id}
              icon={item.icon}
              titulo={item.titulo}
              ativo={categoriaAtiva === item.id}
              onPress={() => setCategoriaAtiva(item.id)}
            />
          ))}
        </ScrollView>

        <View style={styles.resultadoHeader}>
          <Text style={styles.sectionTitle}>Resultados</Text>

          <Text style={styles.quantidade}>
            {resultadosFiltrados.length} item(s)
          </Text>
        </View>

        {resultadosFiltrados.length === 0 ? (
          <View style={styles.semResultado}>
            <Ionicons name="search-outline" size={54} color="#006B3F" />

            <Text style={styles.semResultadoTitulo}>
              Nenhum resultado encontrado
            </Text>

            <Text style={styles.semResultadoTexto}>
              Tente buscar por outro jogo, seleção ou competição.
            </Text>
          </View>
        ) : (
          resultadosFiltrados.map((item) => (
            <CardResultado
              key={item.id}
              tipo={item.tipo}
              titulo={item.titulo}
              subtitulo={item.subtitulo}
              bandeira={item.bandeira}
              icon={item.icon}
              onPress={() => abrirResultado(item)}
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

  inputArea: {
    height: 58,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    marginTop: 25,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#111827',
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 25,
    marginBottom: 14,
  },

  categorias: {
    paddingBottom: 5,
  },

  resultadoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  quantidade: {
    color: '#006B3F',
    fontWeight: 'bold',
    marginTop: 12,
  },

  semResultado: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  semResultadoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 12,
    textAlign: 'center',
  },

  semResultadoTexto: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});