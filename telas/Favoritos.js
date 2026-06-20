import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { buscarFavoritos, salvarFavoritos } from '../services/storage';

import CardResumoFavoritos from '../components/Favoritos/CardResumoFavoritos';
import CardFavorito from '../components/Favoritos/CardFavorito';
import CardNotificacaoFavoritos from '../components/Favoritos/CardNotificacaoFavoritos';

export default function Favoritos({ navigation }) {
  const [aba, setAba] = useState('proximo');
  const [favoritos, setFavoritos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function carregarFavoritos() {
        const dados = await buscarFavoritos();
        setFavoritos(dados || []);
      }

      carregarFavoritos();
    }, [])
  );

  async function removerFavorito(id) {
    const novaLista = favoritos.filter((item) => item.id !== id);

    setFavoritos(novaLista);
    await salvarFavoritos(novaLista);
  }

  const favoritosFiltrados = favoritos.filter((item) => {
    if (!item.status) return aba === 'proximo';
    return item.status === aba;
  });

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Aplicativo/fundo.jpeg')}
        style={styles.fundo}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Image
            source={require('../assets/Aplicativo/logo2.png')}
            style={styles.logo}
          />
        </View>

        <Text style={styles.titulo}>Meus Jogos Favoritos</Text>

        <Text style={styles.subtitulo}>
          Acompanhe e gerencie seus jogos favoritos.
        </Text>

        <View style={styles.abas}>
          <TouchableOpacity
            style={[styles.aba, aba === 'proximo' && styles.abaAtiva]}
            onPress={() => setAba('proximo')}>
            <Text
              style={[
                styles.abaTexto,
                aba === 'proximo' && styles.abaTextoAtivo,
              ]}>
              PRÓXIMOS
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.aba, aba === 'concluido' && styles.abaAtiva]}
            onPress={() => setAba('concluido')}>
            <Text
              style={[
                styles.abaTexto,
                aba === 'concluido' && styles.abaTextoAtivo,
              ]}>
              CONCLUÍDOS
            </Text>
          </TouchableOpacity>
        </View>

        <CardResumoFavoritos quantidade={favoritosFiltrados.length} />

        {favoritosFiltrados.length === 0 ? (
          <View style={styles.vazio}>
            <Ionicons name="star-outline" size={52} color="#006B3F" />

            <Text style={styles.vazioTitulo}>Nenhum favorito encontrado</Text>

            <Text style={styles.vazioTexto}>
              Salve jogos na tela Jogos para eles aparecerem aqui.
            </Text>
          </View>
        ) : (
          favoritosFiltrados.map((item) => (
            <CardFavorito
              key={item.id}
              pais1={item.pais1}
              pais2={item.pais2}
              bandeira1={item.bandeira1}
              bandeira2={item.bandeira2}
              hora={item.hora}
              data={item.data}
              grupo={item.grupo}
              onRemover={() => removerFavorito(item.id)}
              onPress={() =>
                navigation.navigate('DetalhesJogo', { jogo: item })
              }
            />
          ))
        )}

        <CardNotificacaoFavoritos
          onPress={() => navigation.navigate('Notificacoes')}
        />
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
    paddingBottom: 45,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 175,
    height: 100,
    resizeMode: 'contain',
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 20,
  },

  subtitulo: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
    lineHeight: 23,
  },

  abas: {
    flexDirection: 'row',
    marginTop: 32,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  aba: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 14,
  },

  abaAtiva: {
    borderBottomWidth: 3,
    borderBottomColor: '#006B3F',
  },

  abaTexto: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#6B7280',
  },

  abaTextoAtivo: {
    color: '#006B3F',
  },

  vazio: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  vazioTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 12,
  },

  vazioTexto: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
});
