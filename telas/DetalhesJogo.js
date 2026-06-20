import React, { useState } from 'react';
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

import CardInfoJogo from '../components/Detalhes_Jogo/CardInfoJogo';
import CardConfronto from '../components/Detalhes_Jogo/CardConfronto';

import { buscarFavoritos, salvarFavoritos } from '../services/storage';

export default function DetalhesJogo({ navigation, route }) {
  const jogo = route.params?.jogo || {
    id: 1,
    grupo: 'Grupo C',
    pais1: 'Brasil',
    pais2: 'Escócia',
    bandeira1: 'https://flagcdn.com/w320/br.png',
    bandeira2: 'https://flagcdn.com/w320/gb-sct.png',
    hora: '19:00',
    data: '24 JUN • QUA',
    estadio: 'Estádio Azteca',
    cidade: 'Cidade do México',
    status: 'proximo',
    confrontos: [],
  };

  const [aba, setAba] = useState('geral');

  const confrontos = jogo.confrontos || [];

  const escalacao1 = [
    'Alisson',
    'Marquinhos',
    'Éder Militão',
    'Casemiro',
    'Bruno Guimarães',
    'Vini Jr.',
    'Rodrygo',
  ];

  const escalacao2 = [
    'Goleiro',
    'Zagueiro',
    'Lateral',
    'Volante',
    'Meia',
    'Atacante',
    'Centroavante',
  ];

  async function adicionarFavorito() {
    const favoritos = await buscarFavoritos();
    const jaExiste = favoritos.some((item) => item.id === jogo.id);

    if (jaExiste) {
      Alert.alert('Aviso', 'Esse jogo já está nos favoritos.');
      return;
    }

    await salvarFavoritos([...favoritos, jogo]);
    Alert.alert('Favorito', 'Jogo adicionado aos favoritos.');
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
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={32} color="#006B3F" />
          </TouchableOpacity>

          <Text style={styles.headerTitulo}>Detalhes do Jogo</Text>

          <TouchableOpacity onPress={() => navigation.navigate('Notificacoes')}>
            <Ionicons name="notifications-outline" size={27} color="#006B3F" />
          </TouchableOpacity>
        </View>

        <View style={styles.banner}>
          <Text style={styles.competicao}>Copa do Mundo 2026</Text>

          <View style={styles.selo}>
            <Text style={styles.seloTexto}>{jogo.grupo}</Text>
          </View>

          <View style={styles.timesArea}>
            <TouchableOpacity
              style={styles.time}
              onPress={() =>
                navigation.navigate('Selecao', {
                  selecao: {
                    nome: jogo.pais1,
                    bandeira: jogo.bandeira1,
                  },
                })
              }
            >
              <Image
                source={{ uri: jogo.bandeira1 }}
                style={styles.bandeiraGrande}
              />
              <Text style={styles.nomeTime}>{jogo.pais1}</Text>
            </TouchableOpacity>

            <Text style={styles.vs}>VS</Text>

            <TouchableOpacity
              style={styles.time}
              onPress={() =>
                navigation.navigate('Selecao', {
                  selecao: {
                    nome: jogo.pais2,
                    bandeira: jogo.bandeira2,
                  },
                })
              }
            >
              <Image
                source={{ uri: jogo.bandeira2 }}
                style={styles.bandeiraGrande}
              />
              <Text style={styles.nomeTime}>{jogo.pais2}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statusBox}>
            <Text style={styles.statusTexto}>AGENDADO</Text>
          </View>

          <View style={styles.dataHora}>
            <View style={styles.dataItem}>
              <Ionicons name="calendar-outline" size={18} color="#fff" />
              <Text style={styles.dataHoraTexto}>{jogo.data}</Text>
            </View>

            <View style={styles.dataItem}>
              <Ionicons name="time-outline" size={18} color="#fff" />
              <Text style={styles.dataHoraTexto}>{jogo.hora}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoCard}>
          <CardInfoJogo
            icon="business-outline"
            titulo="Estádio"
            valor={jogo.estadio || 'A definir'}
            subtitulo={jogo.cidade || 'Sede da Copa'}
          />

          <View style={styles.divisorVertical} />

          <CardInfoJogo
            icon="trophy-outline"
            titulo="Competição"
            valor="Copa"
            subtitulo={jogo.grupo}
          />

          <View style={styles.divisorVertical} />

          <CardInfoJogo
            icon="football-outline"
            titulo="Árbitro"
            valor="A definir"
            subtitulo="FIFA"
          />

          <View style={styles.divisorVertical} />

          <CardInfoJogo
            icon="partly-sunny-outline"
            titulo="Clima"
            valor="--°C"
            subtitulo="A definir"
          />
        </View>

        <View style={styles.abas}>
          {['geral', 'escalacoes', 'estatisticas', 'confrontos'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.aba, aba === item && styles.abaAtiva]}
              onPress={() => setAba(item)}
            >
              <Text style={[styles.abaTexto, aba === item && styles.abaTextoAtivo]}>
                {item === 'geral'
                  ? 'GERAL'
                  : item === 'escalacoes'
                  ? 'ESCALAÇÕES'
                  : item === 'estatisticas'
                  ? 'ESTATÍSTICAS'
                  : 'CONFRONTOS'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {aba === 'geral' && (
          <>
            <View style={styles.sobreHeader}>
              <Ionicons name="newspaper-outline" size={24} color="#006B3F" />
              <Text style={styles.sectionTitle}>Sobre o jogo</Text>
            </View>

            <Text style={styles.textoSobre}>
              {jogo.pais1} e {jogo.pais2} se enfrentam em uma partida da Copa do
              Mundo 2026. Esse confronto faz parte da fase de grupos e pode ser
              importante para a classificação.
            </Text>

            <View style={styles.dadosCard}>
              <View style={styles.dadosColuna}>
                <Text style={styles.dadosLabel}>DATA</Text>
                <Text style={styles.dadosValor}>{jogo.data}</Text>

                <Text style={styles.dadosLabel}>HORÁRIO</Text>
                <Text style={styles.dadosValor}>{jogo.hora}</Text>
              </View>

              <View style={styles.divisorDados} />

              <View style={styles.dadosColuna}>
                <Text style={styles.dadosLabel}>FASE</Text>
                <Text style={styles.dadosValor}>{jogo.grupo}</Text>

                <Text style={styles.dadosLabel}>STATUS</Text>
                <Text style={styles.dadosValor}>Agendado</Text>
              </View>
            </View>

            <View style={styles.cardFavorito}>
              <View style={styles.favoritoIcon}>
                <Ionicons name="star-outline" size={32} color="#006B3F" />
              </View>

              <View style={styles.favoritoTextoArea}>
                <Text style={styles.favoritoTitulo}>Adicionar aos favoritos</Text>
                <Text style={styles.favoritoTexto}>
                  Salve esse jogo para acompanhar depois.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.botaoAdicionar}
                onPress={adicionarFavorito}
              >
                <Ionicons name="star-outline" size={18} color="#006B3F" />
                <Text style={styles.botaoAdicionarTexto}>Adicionar</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {aba === 'escalacoes' && (
          <View>
            <Text style={styles.sectionTitle}>Prováveis escalações</Text>

            <View style={styles.escalacoesArea}>
              <View style={styles.escalaCard}>
                <Image
                  source={{ uri: jogo.bandeira1 }}
                  style={styles.bandeiraPequena}
                />

                <Text style={styles.escalaTitulo}>{jogo.pais1}</Text>

                {escalacao1.map((jogador, index) => (
                  <Text key={index} style={styles.jogadorTexto}>
                    {index + 1}. {jogador}
                  </Text>
                ))}
              </View>

              <View style={styles.escalaCard}>
                <Image
                  source={{ uri: jogo.bandeira2 }}
                  style={styles.bandeiraPequena}
                />

                <Text style={styles.escalaTitulo}>{jogo.pais2}</Text>

                {escalacao2.map((jogador, index) => (
                  <Text key={index} style={styles.jogadorTexto}>
                    {index + 1}. {jogador}
                  </Text>
                ))}
              </View>
            </View>
          </View>
        )}

        {aba === 'estatisticas' && (
          <View>
            <Text style={styles.sectionTitle}>Estatísticas previstas</Text>

            <View style={styles.statsCard}>
              <LinhaEstatistica titulo="Chance de posse de bola" valor1="55%" valor2="45%" />
              <LinhaEstatistica titulo="Finalizações previstas" valor1="12" valor2="8" />
              <LinhaEstatistica titulo="Escanteios previstos" valor1="6" valor2="4" />
              <LinhaEstatistica titulo="Cartões previstos" valor1="2" valor2="2" />
            </View>
          </View>
        )}

        {aba === 'confrontos' && (
          <View>
            <Text style={styles.sectionTitle}>Últimos confrontos</Text>

            {confrontos.length === 0 ? (
              <View style={styles.placeholder}>
                <Ionicons name="football-outline" size={52} color="#006B3F" />
                <Text style={styles.placeholderTitulo}>Nenhum confronto</Text>
                <Text style={styles.placeholderTexto}>
                  Ainda não há confrontos cadastrados para este jogo.
                </Text>
              </View>
            ) : (
              confrontos.map((item) => (
                <CardConfronto
                  key={item.id}
                  pais1={item.pais1}
                  pais2={item.pais2}
                  bandeira1={item.bandeira1}
                  bandeira2={item.bandeira2}
                  placar={item.placar}
                  data={item.data}
                  competicao={item.competicao}
                />
              ))
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function LinhaEstatistica({ titulo, valor1, valor2 }) {
  return (
    <View style={styles.linhaEstatistica}>
      <Text style={styles.valorEstatistica}>{valor1}</Text>
      <Text style={styles.tituloEstatistica}>{titulo}</Text>
      <Text style={styles.valorEstatistica}>{valor2}</Text>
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
    paddingHorizontal: 18,
    paddingTop: 45,
    paddingBottom: 45,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  headerTitulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#111827',
  },

  banner: {
    backgroundColor: '#003F25',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 22,
    alignItems: 'center',
  },

  competicao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },

  selo: {
    backgroundColor: '#006B3F',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginTop: 12,
  },

  seloTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    textTransform: 'uppercase',
  },

  timesArea: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 18,
  },

  time: {
    width: '35%',
    alignItems: 'center',
  },

  bandeiraGrande: {
    width: 85,
    height: 85,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: '#fff',
  },

  nomeTime: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 12,
    textTransform: 'uppercase',
    textAlign: 'center',
  },

  vs: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  statusBox: {
    backgroundColor: '#006B3F',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginTop: 12,
  },

  statusTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },

  dataHora: {
    flexDirection: 'row',
    marginTop: 18,
    gap: 18,
  },

  dataItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  dataHoraTexto: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 6,
  },

  infoCard: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    flexDirection: 'row',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    marginBottom: 26,
  },

  divisorVertical: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },

  abas: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginBottom: 24,
  },

  aba: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 12,
  },

  abaAtiva: {
    borderBottomWidth: 3,
    borderBottomColor: '#006B3F',
  },

  abaTexto: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#6B7280',
  },

  abaTextoAtivo: {
    color: '#006B3F',
  },

  sobreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 14,
  },

  textoSobre: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 23,
    marginTop: 14,
    marginBottom: 20,
  },

  dadosCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    marginBottom: 28,
  },

  dadosColuna: {
    flex: 1,
  },

  dadosLabel: {
    color: '#6B7280',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 8,
  },

  dadosValor: {
    color: '#111827',
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 4,
    marginBottom: 10,
  },

  divisorDados: {
    width: 1,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 18,
  },

  cardFavorito: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginTop: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  favoritoIcon: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  favoritoTextoArea: {
    flex: 1,
  },

  favoritoTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },

  favoritoTexto: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },

  botaoAdicionar: {
    borderWidth: 1,
    borderColor: '#006B3F',
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  botaoAdicionarTexto: {
    color: '#006B3F',
    fontWeight: 'bold',
    marginLeft: 5,
    fontSize: 13,
  },

  escalacoesArea: {
    flexDirection: 'row',
    gap: 12,
  },

  escalaCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  bandeiraPequena: {
    width: 45,
    height: 45,
    borderRadius: 25,
    alignSelf: 'center',
    marginBottom: 10,
  },

  escalaTitulo: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
  },

  jogadorTexto: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 7,
  },

  statsCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  linhaEstatistica: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },

  valorEstatistica: {
    width: 48,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#006B3F',
    fontSize: 16,
  },

  tituloEstatistica: {
    flex: 1,
    textAlign: 'center',
    color: '#374151',
    fontWeight: '600',
    fontSize: 13,
  },

  placeholder: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  placeholderTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 12,
  },

  placeholderTexto: {
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});