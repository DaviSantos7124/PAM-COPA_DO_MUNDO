import AsyncStorage from '@react-native-async-storage/async-storage';

// =======================
// USUÁRIO
// =======================

export async function salvarUsuario(usuario) {
  try {
    await AsyncStorage.setItem(
      'usuario',
      JSON.stringify(usuario)
    );
  } catch (error) {
    console.log('Erro ao salvar usuário:', error);
  }
}

export async function buscarUsuario() {
  try {
    const dados = await AsyncStorage.getItem('usuario');

    if (dados !== null) {
      return JSON.parse(dados);
    }

    return null;
  } catch (error) {
    console.log('Erro ao buscar usuário:', error);
    return null;
  }
}

export async function removerUsuario() {
  try {
    await AsyncStorage.removeItem('usuario');
  } catch (error) {
    console.log('Erro ao remover usuário:', error);
  }
}

// =======================
// FAVORITOS
// =======================

export async function salvarFavoritos(favoritos) {
  try {
    await AsyncStorage.setItem(
      'favoritos',
      JSON.stringify(favoritos)
    );
  } catch (error) {
    console.log('Erro ao salvar favoritos:', error);
  }
}

export async function buscarFavoritos() {
  try {
    const dados = await AsyncStorage.getItem('favoritos');

    if (dados !== null) {
      return JSON.parse(dados);
    }

    return [];
  } catch (error) {
    console.log('Erro ao buscar favoritos:', error);
    return [];
  }
}

// =======================
// NOTIFICAÇÕES
// =======================

export async function salvarNotificacoes(notificacoes) {
  try {
    await AsyncStorage.setItem(
      'notificacoes',
      JSON.stringify(notificacoes)
    );
  } catch (error) {
    console.log('Erro ao salvar notificações:', error);
  }
}

export async function buscarNotificacoes() {
  try {
    const dados = await AsyncStorage.getItem('notificacoes');

    if (dados !== null) {
      return JSON.parse(dados);
    }

    return [];
  } catch (error) {
    console.log('Erro ao buscar notificações:', error);
    return [];
  }
}

// =======================
// CONFIGURAÇÕES
// =======================

export async function salvarConfiguracoes(configuracoes) {
  try {
    await AsyncStorage.setItem(
      'configuracoes',
      JSON.stringify(configuracoes)
    );
  } catch (error) {
    console.log('Erro ao salvar configurações:', error);
  }
}

export async function buscarConfiguracoes() {
  try {
    const dados = await AsyncStorage.getItem('configuracoes');

    if (dados !== null) {
      return JSON.parse(dados);
    }

    return null;
  } catch (error) {
    console.log('Erro ao buscar configurações:', error);
    return null;
  }
}

// =======================
// LIMPAR TUDO
// =======================

export async function limparTudo() {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.log('Erro ao limpar dados:', error);
  }
}