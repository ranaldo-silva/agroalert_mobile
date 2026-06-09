import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '@/features/auth/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { router } from 'expo-router';
import { Colors } from '@/types';
import { getFirebaseErrorMessage } from '@/utils/firebaseErrors';
import Toast from 'react-native-toast-message';

/**
 * TELA DE CADASTRO
 * Permite que um novo agricultor crie sua conta.
 */
export default function SignupScreen() {
  const { register } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Validação em tempo real: o botão de Criar Conta só é ativado se os campos estiverem preenchidos e as senhas baterem
  const isFormValid = nome.length > 0 && email.length > 0 && senha.length >= 6 && senha === confirmarSenha;

  async function handleSignup() {
    if (!isFormValid) return;
    setLoading(true);
    try {
      await register(nome, email, senha, telefone);
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Erro no cadastro', text2: getFirebaseErrorMessage(e) });
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }} 
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Feather name="arrow-left" size={16} color={Colors.white} />
              <Text style={styles.backText}>Voltar</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.logoBadge}>
            <Image source={require('../assets/logo.png')} style={styles.logoImage} />
          </View>
          
          <Text style={styles.title}>Criar Conta</Text>
          <Text style={styles.subtitle}>Preencha seus dados para se cadastrar</Text>
        </View>

        <View style={styles.formContent}>
          <Input 
            label="Nome completo" 
            value={nome} 
            onChangeText={setNome} 
            placeholder="João da Silva"
            leftIcon="user"
          />
          <Input 
            label="E-mail" 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none" 
            keyboardType="email-address" 
            textContentType="emailAddress"
            autoComplete="email"
            placeholder="seu@email.com"
            leftIcon="mail"
          />
          <Input 
            label="Telefone" 
            value={telefone} 
            onChangeText={setTelefone} 
            keyboardType="phone-pad" 
            textContentType="telephoneNumber"
            autoComplete="tel"
            placeholder="(11) 99999-9999"
            leftIcon="phone"
          />
          <Input 
            label="Senha" 
            value={senha} 
            onChangeText={setSenha} 
            secureTextEntry={!showPassword} 
            placeholder="********"
            leftIcon="lock"
            rightIcon={showPassword ? "eye-off" : "eye"}
            onRightIconPress={() => setShowPassword(!showPassword)}
          />
          <Input 
            label="Confirmar senha" 
            value={confirmarSenha} 
            onChangeText={setConfirmarSenha} 
            secureTextEntry={!showConfirmPassword} 
            placeholder="********"
            leftIcon="lock"
            rightIcon={showConfirmPassword ? "eye-off" : "eye"}
            onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
          />
          
          <View style={styles.buttonContainer}>
            <Button 
              title="Criar Conta" 
              onPress={handleSignup} 
              loading={loading} 
              disabled={!isFormValid}
            />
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
  headerTop: { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginBottom: 12 },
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
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4
  },
  backText: { color: Colors.white, fontWeight: 'bold', fontSize: 14 },
  title: { color: Colors.white, fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { color: Colors.light, fontSize: 14 },
  formContainer: { flex: 1 },
  formContent: { padding: 24, paddingBottom: 48 },
  buttonContainer: { marginTop: 16 },
});
