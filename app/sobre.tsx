import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { TECH_INFO, VERSION } from '@/features/sobre/constants';
import { Colors, S, R } from '@/types';

export default function SobreScreen() {
  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={[Colors.primary, Colors.primary3]} style={styles.hero}>
        <TouchableOpacity onPress={() => router.canGoBack() ? router.back() : router.replace('/dashboard')} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={Colors.white} />
        </TouchableOpacity>
        <View style={styles.logoBadge}>
          <Image source={require('../assets/logo.png')} style={styles.logoImage} />
        </View>
        <Text style={styles.heroSub}>Versão {VERSION}</Text>
      </LinearGradient>
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>O AgroAlert</Text>
          <Text style={styles.descriptionText}>
            O AgroAlert é um sistema inteligente de monitoramento climático para propriedades agrícolas.
            Utilizando sensores IoT, ele analisa dados em tempo real (como temperatura, umidade, chuvas e ventos)
            para notificar os agricultores automaticamente sobre riscos na lavoura, garantindo ações rápidas e
            aumento da produtividade.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Arquitetura do Projeto</Text>
          <View style={styles.flowContainer}>
            <View style={styles.flowItem}>
              <View style={styles.flowIconBox}>
                <Feather name="cpu" size={24} color={Colors.primary} />
              </View>
              <Text style={styles.flowText}>Sensores</Text>
              <Text style={styles.flowSubText}>Coleta no Campo</Text>
            </View>
            
            <Feather name="arrow-right" size={20} color={Colors.gray3} />
            
            <View style={styles.flowItem}>
              <View style={styles.flowIconBox}>
                <Feather name="cloud" size={24} color={Colors.primary} />
              </View>
              <Text style={styles.flowText}>Nuvem API</Text>
              <Text style={styles.flowSubText}>Análise em Tempo Real</Text>
            </View>

            <Feather name="arrow-right" size={20} color={Colors.gray3} />
            
            <View style={styles.flowItem}>
              <View style={styles.flowIconBox}>
                <Feather name="smartphone" size={24} color={Colors.primary} />
              </View>
              <Text style={styles.flowText}>App Mobile</Text>
              <Text style={styles.flowSubText}>Alertas ao Agricultor</Text>
            </View>
          </View>
        </View>

        <Text style={styles.footerText}>
          criado por Grupo Academico da faculdade Fiap, Projeto Global Solutions
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray1 },
  hero: { height: 240, justifyContent: 'center', alignItems: 'center', paddingTop: 20 },
  backButton: { position: 'absolute', top: 50, left: 20, padding: 8, backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: 20 },
  logoBadge: {
    width: 100,
    height: 100,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  logoImage: { 
    width: 100, 
    height: 100, 
    resizeMode: 'contain',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  heroSub: { color: Colors.light, fontSize: 16 },
  content: { padding: S.lg, gap: S.md },
  card: { backgroundColor: Colors.white, padding: S.md, borderRadius: R.md, elevation: 1 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: S.sm, color: Colors.dark },
  descriptionText: { fontSize: 14, color: Colors.gray4, lineHeight: 22 },
  itemText: { fontSize: 14, color: Colors.gray4, marginBottom: 4 },
  flowContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  flowItem: { alignItems: 'center', width: 85 },
  flowIconBox: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.lighter, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  flowText: { fontSize: 12, fontWeight: 'bold', color: Colors.dark, textAlign: 'center' },
  flowSubText: { fontSize: 10, color: Colors.gray3, textAlign: 'center', marginTop: 2 },
  footerText: { textAlign: 'center', fontSize: 12, color: Colors.gray3, marginTop: S.md },
});
