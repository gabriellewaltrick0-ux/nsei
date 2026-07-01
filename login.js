import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagemErro, setMensagemErro] = useState('');
  const [carregando, setCarregando] = useState(false); // Feedback visual de carregamento

  const fazerLogin = () => {
    if (!email || !senha) {
      setMensagemErro('Por favor, preencha todos os campos.');
      return;
    }

    setMensagemErro('');
    setCarregando(true);

    signInWithEmailAndPassword(auth, email.trim(), senha) // .trim() remove espaços em branco acidentais
      .then(credenciaisUsuario => {
        setCarregando(false);
        navigation.navigate('Inicio', { nome: credenciaisUsuario.user.email });
      })
      .catch(erro => {
        setCarregando(false);
        // Tratamento de erro mais amigável baseado no código do Firebase
        if (erro.code === 'auth/invalid-credential' || erro.code === 'auth/user-not-found' || erro.code === 'auth/wrong-password') {
          setMensagemErro('E-mail ou senha incorretos.');
        } else if (erro.code === 'auth/invalid-email') {
          setMensagemErro('Formato de e-mail inválido.');
        } else {
          setMensagemErro('Ocorreu um erro ao entrar. Tente novamente.');
        }
        console.log(erro.code);
      });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.titulo}>Celula Vida</Text>
        <Text style={styles.subtitulo}>Onde Deus é a nossa vida</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />
        </View>

        <TouchableOpacity 
          style={styles.botaoEsqueceu} 
          onPress={() => navigation.navigate('Esqueceuasenha')}
        >
          <Text style={styles.linkEsqueceu}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={fazerLogin} disabled={carregando}>
          {carregando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.textoBotao}>Entrar</Text>
          )}
        </TouchableOpacity>

        {mensagemErro !== '' && (
          <Text style={styles.erro}>{mensagemErro}</Text>
        )}

        <View style={styles.footer}>
          <Text style={styles.textoNormal}>Não possui conta?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Registrar')}>
            <Text style={styles.link}> Registre-se agora</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}