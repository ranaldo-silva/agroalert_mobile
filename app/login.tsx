import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '@/features/auth/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { router } from 'expo-router';
import { Colors } from '@/types';
import { getFirebaseErrorMessage } from '@/utils/firebaseErrors';
import Toast from 'react-native-toast-message';

/**
 * TELA DE LOGIN
 * Tela inicial caso o usuário não esteja logado.
 * Usa um KeyboardAvoidingView + ScrollView para garantir que o teclado do celular
 * nunca cubra os campos de e-mail e senha ao digitar.
 */
export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // O botão de entrar só fica clicável se o cara digitou email e senha
  const isFormValid = email.length > 0 && senha.length > 0;

  async function handleLogin() {
    if (!isFormValid) return;
    setLoading(true);
    try {
      // Chama a função central do nosso AuthContext
      await login(email, senha);
    } catch (e: any) {
      // Se der erro (ex: senha errada), traduzimos o erro técnico do Firebase
      // para uma mensagem amigável (Toast) no topo da tela.
      Toast.show({ type: 'error', text1: 'Erro no login', text2: getFirebaseErrorMessage(e) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.logoBadge}>
            <Image source={require('../assets/logo.png')} style={styles.logoImage} />
          </View>
          <Text style={styles.title}>Bem-vindo de volta,{'\n'}Agricultor!</Text>
          <Text style={styles.subtitle}>Acesse sua conta para ver os alertas</Text>
        </View>
        
        <View style={styles.form}>
          <Input 
            label="E-mail" 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none" 
            keyboardType="email-address"
            leftIcon="user"
            placeholder="seu@email.com"
          />
          <Input 
            label="Senha" 
            value={senha} 
            onChangeText={setSenha} 
            secureTextEntry={!showPassword}
            leftIcon="lock"
            rightIcon={showPassword ? "eye-off" : "eye"}
            onRightIconPress={() => setShowPassword(!showPassword)}
            placeholder="********"
          />
          
          <View style={styles.buttonContainer}>
            <Button 
              title="Entrar" 
              onPress={handleLogin} 
              loading={loading} 
              disabled={!isFormValid}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.noAccountText}>Não tem conta? </Text>
            <TouchableOpacity onPress={() => router.push('/signup')}>
              <Text style={styles.signupText}>Cadastre-se</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray1 },
  header: { 
    backgroundColor: Colors.primary,
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  logoBadge: {
    width: 90,
    height: 90,
    alignSelf: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  logoImage: { 
    width: 90, 
    height: 90, 
    resizeMode: 'contain',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  title: { color: Colors.white, fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { color: Colors.light, fontSize: 14 },
  form: { flex: 1, padding: 24, backgroundColor: Colors.gray1 },
  buttonContainer: { marginTop: 16, marginBottom: 32 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 32 },
  noAccountText: { color: Colors.gray3 },
  signupText: { color: Colors.primary, fontWeight: 'bold' },
});
