import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import CardInfoSelecao from '../components/Selecao/CardInfoSelecao';
import CardJogoSelecao from '../components/Selecao/CardJogoSelecao';
import CardTituloSelecao from '../components/Selecao/CardTituloSelecao';

import { dadosSelecoes } from '../data/Selecao/dadosSelecoes';

export default function Selecao({ navigation, route }) {
  const [aba, setAba] = useState('info');

  const selecao = route.params?.selecao || {
    nome: 'Brasil',
    bandeira: 'https://flagcdn.com/w320/br.png',
  };

  const info =
    dadosSelecoes[selecao.nome] || {
      nomePt: selecao.nome || 'Seleção',
      federacao: 'Federação não cadastrada',
      continente: 'Não informado',
      tecnico: 'Não informado',
      ranking: '--',
      copas: '--',
      continentais: '--',
      tituloContinental: 'Títulos continentais',
      fundacao: '--',
      melhorResultado: 'Não informado',
      capitao: 'Não informado',
      participacoes: '--',
      artilheiro: 'Não informado',
      estadio: 'Não informado',
      primeiraParticipacao: 'Não informado',
      descricao: 'Informações desta seleção ainda não foram cadastradas.',
      curiosidade: 'Essa seleção ainda não possui uma curiosidade cadastrada.',
      elenco: ['Dados do elenco não cadastrados.'],
      ultimos: [],
      proximos: [],
    };

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Aplicativo/fundo.jpeg')}
        style={styles.fundo}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={32} color="#006B3F" />
          </TouchableOpacity>

          <Text style={styles.headerTitulo}>Seleção</Text>

          <TouchableOpacity>
            <Ionicons name="star-outline" size={30} color="#006B3F" />
          </TouchableOpacity>
        </View>

        <View style={styles.banner}>
          <View style={styles.topoBanner}>
            <Image
              source={{ uri: selecao.bandeira }}
              style={styles.bandeiraGrande}
            />

            <View style={styles.infoBanner}>
              <Text style={styles.nomeSelecao} numberOfLines={1}>
                {info.nomePt}
              </Text>

              <Text style={styles.federacao} numberOfLines={2}>
                {info.federacao}
              </Text>
            </View>
          </View>

          <View style={styles.dadosBanner}>
            <InfoBanner
              icon="calendar-outline"
              titulo="Fundação"
              valor={info.fundacao}
            />

            <InfoBanner
              icon="trophy-outline"
              titulo="Títulos da Copa"
              valor={info.copas}
            />

            <InfoBanner
              icon="globe-outline"
              titulo="Continente"
              valor={info.continente}
            />
          </View>

          <Text style={styles.descricao}>{info.descricao}</Text>
        </View>

        <View style={styles.abas}>
          <Aba
            titulo="INFORMAÇÕES"
            ativa={aba === 'info'}
            onPress={() => setAba('info')}
          />

          <Aba
            titulo="ELENCO"
            ativa={aba === 'elenco'}
            onPress={() => setAba('elenco')}
          />

          <Aba
            titulo="ÚLTIMOS"
            ativa={aba === 'ultimos'}
            onPress={() => setAba('ultimos')}
          />

          <Aba
            titulo="PRÓXIMOS"
            ativa={aba === 'proximos'}
            onPress={() => setAba('proximos')}
          />
        </View>

        {aba === 'info' && <AbaInfo info={info} />}

        {aba === 'elenco' && <AbaElenco elenco={info.elenco} />}

        {aba === 'ultimos' && (
          <AbaJogos
            titulo="Últimos jogos"
            jogos={info.ultimos}
            bandeira={selecao.bandeira}
            nome={info.nomePt}
          />
        )}

        {aba === 'proximos' && (
          <AbaJogos
            titulo="Próximos jogos"
            jogos={info.proximos}
            bandeira={selecao.bandeira}
            nome={info.nomePt}
          />
        )}
      </ScrollView>
    </View>
  );
}

function AbaInfo({ info }) {
  return (
    <View style={styles.conteudo}>
      <Text style={styles.sectionTitle}>Informações gerais</Text>

      <View style={styles.cardInfo}>
        <CardInfoSelecao
          icon="shirt-outline"
          titulo="Técnico"
          valor={info.tecnico}
        />

        <CardInfoSelecao
          icon="stats-chart-outline"
          titulo="Ranking FIFA"
          valor={info.ranking}
        />

        <CardInfoSelecao
          icon="trophy-outline"
          titulo="Melhor resultado"
          valor={info.melhorResultado}
        />

        <CardInfoSelecao
          icon="person-circle-outline"
          titulo="Capitão"
          valor={info.capitao}
        />

        <CardInfoSelecao
          icon="football-outline"
          titulo="Participações em Copas"
          valor={info.participacoes}
        />

        <CardInfoSelecao
          icon="radio-button-on-outline"
          titulo="Maior artilheiro"
          valor={info.artilheiro}
        />

        <CardInfoSelecao
          icon="business-outline"
          titulo="Estádio principal"
          valor={info.estadio}
        />

        <CardInfoSelecao
          icon="flag-outline"
          titulo="Primeira participação"
          valor={info.primeiraParticipacao}
        />
      </View>

      <Text style={styles.sectionTitle}>Títulos conquistados</Text>

      <View style={styles.titulosArea}>
        <CardTituloSelecao
          numero={info.copas}
          titulo="Copas do Mundo"
          texto="Títulos mundiais conquistados"
        />

        <CardTituloSelecao
          numero={info.continentais}
          titulo={info.tituloContinental}
          texto="Títulos continentais conquistados"
        />
      </View>

      <View style={styles.curiosidade}>
        <Ionicons name="star-outline" size={32} color="#006B3F" />

        <View style={styles.curiosidadeInfo}>
          <Text style={styles.curiosidadeTitulo}>Você sabia?</Text>

          <Text style={styles.curiosidadeTexto}>{info.curiosidade}</Text>
        </View>

        <Ionicons name="chevron-forward" size={22} color="#111827" />
      </View>
    </View>
  );
}

function AbaElenco({ elenco }) {
  return (
    <View style={styles.conteudo}>
      <Text style={styles.sectionTitle}>Elenco principal</Text>

      <View style={styles.cardInfo}>
        {elenco.map((jogador, index) => (
          <View key={index} style={styles.jogadorItem}>
            <View style={styles.numeroJogador}>
              <Text style={styles.numeroJogadorTexto}>{index + 1}</Text>
            </View>

            <View style={styles.jogadorInfo}>
              <Text style={styles.jogadorNome}>{jogador}</Text>
              <Text style={styles.jogadorPosicao}>Jogador da seleção</Text>
            </View>

            <Ionicons name="person-outline" size={22} color="#006B3F" />
          </View>
        ))}
      </View>
    </View>
  );
}

function AbaJogos({ titulo, jogos, bandeira, nome }) {
  return (
    <View style={styles.conteudo}>
      <Text style={styles.sectionTitle}>{titulo}</Text>

      {jogos.length === 0 ? (
        <View style={styles.placeholder}>
          <Ionicons name="football-outline" size={52} color="#006B3F" />

          <Text style={styles.placeholderTitulo}>Nenhum jogo encontrado</Text>

          <Text style={styles.placeholderTexto}>
            Ainda não há jogos cadastrados para esta seleção.
          </Text>
        </View>
      ) : (
        jogos.map((jogo, index) => (
          <CardJogoSelecao
            key={index}
            pais1={jogo.pais1 || nome}
            pais2={jogo.pais2}
            placar={jogo.placar}
            data={jogo.data}
            competicao={jogo.competicao}
            bandeira1={bandeira}
            bandeira2={jogo.bandeira2}
          />
        ))
      )}
    </View>
  );
}

function InfoBanner({ icon, titulo, valor }) {
  return (
    <View style={styles.infoBannerItem}>
      <Ionicons name={icon} size={24} color="#fff" />

      <View style={styles.infoBannerTextoArea}>
        <Text style={styles.infoBannerTitulo}>{titulo}</Text>
        <Text style={styles.infoBannerValor}>{valor}</Text>
      </View>
    </View>
  );
}

function Aba({ titulo, ativa, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.aba, ativa && styles.abaAtiva]}
      onPress={onPress}
    >
      <Text style={[styles.abaTexto, ativa && styles.abaTextoAtivo]}>
        {titulo}
      </Text>
    </TouchableOpacity>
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

  header: {
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },

  banner: {
    backgroundColor: '#003F25',
    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 35,
  },

  topoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  bandeiraGrande: {
    width: 95,
    height: 95,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: '#fff',
  },

  infoBanner: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },

  nomeSelecao: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },

  federacao: {
    color: '#fff',
    fontSize: 14,
    marginTop: 6,
    lineHeight: 19,
  },

  dadosBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },

  infoBannerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '32%',
  },

  infoBannerTextoArea: {
    marginLeft: 8,
    flex: 1,
  },

  infoBannerTitulo: {
    color: '#D1D5DB',
    fontSize: 11,
  },

  infoBannerValor: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 2,
  },

  descricao: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 28,
  },

  abas: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    marginTop: -18,
    flexDirection: 'row',
    paddingTop: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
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

  conteudo: {
    paddingHorizontal: 22,
    paddingBottom: 45,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 25,
    marginBottom: 14,
  },

  cardInfo: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  titulosArea: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },

  curiosidade: {
    backgroundColor: '#FFF8E1',
    borderRadius: 18,
    padding: 18,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },

  curiosidadeInfo: {
    flex: 1,
    marginLeft: 14,
  },

  curiosidadeTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },

  curiosidadeTexto: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 19,
    marginTop: 4,
  },

  jogadorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },

  numeroJogador: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  numeroJogadorTexto: {
    color: '#006B3F',
    fontWeight: 'bold',
  },

  jogadorInfo: {
    flex: 1,
  },

  jogadorNome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
  },

  jogadorPosicao: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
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