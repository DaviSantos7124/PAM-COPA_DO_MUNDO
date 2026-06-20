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

import { buscarUsuario, removerUsuario } from '../services/storage';

import ItemPerfil from '../components/Perfil/ItemPerfil';
import OpcaoPerfil from '../components/Perfil/OpcaoPerfil';

export default function Perfil({ navigation }) {
  const [usuario, setUsuario] = useState({
    nomeUsuario: 'usuario',
    nomeCompleto: 'Nome do Usuário',
    numero: '(00) 00000-0000',
    email: 'email@exemplo.com',
  });

  useEffect(() => {
    async function carregarUsuario() {
      const usuarioSalvo = await buscarUsuario();

      if (usuarioSalvo) {
        setUsuario(usuarioSalvo);
      }
    }

    carregarUsuario();
  }, []);

  async function sairConta() {
    await removerUsuario();
    navigation.replace('Login');
  }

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

          <TouchableOpacity onPress={() => navigation.navigate('Configuracao')}>
            <Ionicons name="settings-outline" size={28} color="#006B3F" />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>Meu Perfil</Text>

        <Text style={styles.subtitulo}>
          Gerencie suas informações e preferências.
        </Text>

        <View style={styles.card}>
          <View style={styles.areaUsuario}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={56} color="#006B3F" />
            </View>

            <View style={styles.infoUsuario}>
              <Text style={styles.nome} numberOfLines={1}>
                {usuario.nomeCompleto}
              </Text>

              <Text style={styles.user} numberOfLines={1}>
                @{usuario.nomeUsuario}
              </Text>

              <View style={styles.verificado}>
                <Ionicons name="shield-checkmark" size={15} color="#006B3F" />
                <Text style={styles.verificadoTexto}>Conta verificada</Text>
              </View>
            </View>
          </View>

          <View style={styles.divisor} />

          <Text style={styles.sectionTitle}>Dados da conta</Text>

          <ItemPerfil
            icon="person-outline"
            label="Nome de usuário"
            value={usuario.nomeUsuario}
          />

          <ItemPerfil
            icon="id-card-outline"
            label="Nome completo"
            value={usuario.nomeCompleto}
          />

          <ItemPerfil
            icon="call-outline"
            label="Número"
            value={usuario.numero}
          />

          <ItemPerfil
            icon="mail-outline"
            label="E-mail"
            value={usuario.email}
          />

          <ItemPerfil
            icon="lock-closed-outline"
            label="Senha"
            value="********"
            arrow
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  scroll: {
    paddingHorizontal: 22,
    paddingTop: 45,
    paddingBottom: 45,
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
  },

  titulo: {
    fontSize: 31,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 10,
  },

  subtitulo: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    marginTop: 5,
    width: '70%',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    marginTop: 28,
    padding: 18,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    overflow: 'hidden',
  },

  areaUsuario: {
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 60,
    backgroundColor: '#EEF5F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  infoUsuario: {
    flex: 1,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },

  user: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 3,
  },

  verificado: {
    backgroundColor: '#EEF5F1',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9,
    alignSelf: 'flex-start',
  },

  verificadoTexto: {
    color: '#006B3F',
    fontWeight: 'bold',
    marginLeft: 5,
    fontSize: 13,
  },

  divisor: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 22,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#006B3F',
    marginBottom: 14,
    marginTop: 6,
  },
});
