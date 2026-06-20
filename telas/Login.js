import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { buscarUsuario } from '../services/storage';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function fazerLogin() {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha o e-mail e a senha.');
      return;
    }

    const usuario = await buscarUsuario();

    if (!usuario) {
      Alert.alert('Erro', 'Nenhuma conta cadastrada.');
      return;
    }

    if (
      email.trim().toLowerCase() === usuario.email.toLowerCase() &&
      senha === usuario.senha
    ) {
      navigation.replace('MenuTabs');
    } else {
      Alert.alert('Erro', 'E-mail ou senha incorretos.');
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Image
        source={require('../assets/Aplicativo/fundo.jpeg')}
        style={styles.fundo}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.logoArea}>
          <Image
            source={require('../assets/Aplicativo/logo.jpeg')}
            style={styles.logo}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.titulo}>Bem-vindo de volta!</Text>
          <Text style={styles.texto}>Faça login para continuar</Text>

          <Text style={styles.label}>E-mail</Text>
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="Digite seu e-mail"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Senha</Text>
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={22} color="#006B3F" />
            <TextInput
              placeholder="Digite sua senha"
              secureTextEntry
              style={styles.input}
              value={senha}
              onChangeText={setSenha}
            />
            <Ionicons name="eye-outline" size={22} color="#006B3F" />
          </View>

          <Text style={styles.esqueceu}>Esqueceu sua senha?</Text>

          <TouchableOpacity style={styles.botao} onPress={fazerLogin}>
            <Text style={styles.textoBotao}>ENTRAR</Text>
          </TouchableOpacity>

          <Text style={styles.ou}>OU</Text>

          <TouchableOpacity style={styles.google}>
            <Image
              source={require('../assets/Login/googleIcon.png')}
              style={styles.googleIcon}
            />
            <Text style={styles.googleText}>Entrar com Google</Text>
          </TouchableOpacity>

          <Text style={styles.cadastroTexto}>Ainda não tem uma conta?</Text>

          <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
            <Text style={styles.cadastro}>Cadastre-se agora</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 35,
  },

  fundo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  logoArea: {
    alignItems: 'center',
    marginTop: 45,
  },

  logo: {
    width: 220,
    height: 220,
    resizeMode: 'contain',
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 28,
    marginTop: -15,
    borderRadius: 28,
    padding: 18,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#006B3F',
    textAlign: 'center',
  },

  texto: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 18,
    fontSize: 14,
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 15,
    color: '#222',
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    marginBottom: 14,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
  },

  esqueceu: {
    color: '#006B3F',
    textAlign: 'right',
    marginBottom: 18,
    fontSize: 14,
  },

  botao: {
    backgroundColor: '#006B3F',
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  ou: {
    textAlign: 'center',
    color: '#aaa',
    marginVertical: 13,
    fontSize: 15,
  },

  google: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  googleIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },

  googleText: {
    fontSize: 15,
    fontWeight: '600',
  },

  cadastroTexto: {
    textAlign: 'center',
    marginTop: 18,
    color: '#555',
    fontSize: 14,
  },

  cadastro: {
    textAlign: 'center',
    color: '#006B3F',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    marginTop: 4,
    fontSize: 14,
  },
});
