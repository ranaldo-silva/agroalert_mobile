# 🌱 AgroAlert — Mobile App

> **Sistema de Alertas Climáticos e Monitoramento Agrícola para Pequenos Produtores**  
> FIAP Global Solution 2026/1

---

## 👥 Integrantes

| Nome | RM |
|------|----|
| Ranaldo José da Silva | RM 559210 |
| Fabricio José da Silva | RM 560694 |
| Otoniel Arantes Barbado | RM 560112 |
| Enzo Elia Tarraga | RM 560901 |
| Rafael Terra Teodoro | RM 560955 |

---

## 📋 Sobre o Projeto

O **AgroAlert** é uma solução completa de monitoramento agrícola voltada a pequenos e médios produtores rurais. Através de um aplicativo mobile (React Native + Expo) integrado a uma API REST (Java Spring Boot), o sistema coleta dados climáticos via sensores IoT, analisa automaticamente os riscos para a lavoura e envia alertas em tempo real para o agricultor — permitindo tomadas de decisão rápidas e assertivas para proteger sua produção.

### Problema que resolve

Pequenos agricultores frequentemente não têm acesso a sistemas de monitoramento climático em tempo real, sofrendo perdas significativas por eventos como geadas, secas, granizo e inundações. O AgroAlert democratiza esse acesso com uma interface simples e notificações automáticas.

---

## 🏗️ Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                        AGROALERT SYSTEM                         │
├──────────────────┬──────────────────┬───────────────────────────┤
│   IoT Simulator  │   Mobile App     │       Backend API         │
│   (HTML/JS)      │ (React Native)   │   (Java Spring Boot)      │
│                  │                  │                           │
│  Simula sensores │  Expo Router     │  REST Controllers         │
│  climáticos que  │  TanStack Query  │  RabbitMQ Consumer        │
│  enviam dados    │  Firebase Auth   │  Oracle Cloud DB          │
│  para a API      │  Expo Push Notif │  CloudAMQP Broker         │
└────────┬─────────┴────────┬─────────┴─────────────┬─────────────┘
         │                  │                        │
         ▼                  ▼                        ▼
   POST /api/dados   Bearer JWT Token       Firebase Auth (JWT)
   climáticos        Headers (auto)         Validation Filter
         │                  │                        │
         └──────────────────┴───────────► API Agro Alert
                                          (Render.com)
                                          https://api-agro-alert.onrender.com
```

### Componentes

| Componente | Tecnologia | Hospedagem |
|------------|-----------|------------|
| Mobile App | React Native + Expo 56 | APK (Android) |
| Backend API | Java 17 + Spring Boot 3 | Render.com |
| Banco de Dados | Oracle 21c | Oracle Cloud (FIAP) |
| Autenticação | Firebase Auth | Firebase (Google) |
| Message Broker | RabbitMQ | CloudAMQP |
| Notificações Push | Expo Notifications | Expo Push Service |

---

## 📱 Funcionalidades do App

### Autenticação
- Cadastro de novo agricultor (e-mail + senha via Firebase)
- Login com persistência de sessão
- Auto-logout em caso de token expirado (HTTP 401)

### Dashboard
- Visão geral das propriedades cadastradas
- Resumo de alertas ativos por nível de risco
- Acesso rápido às principais funcionalidades

### Gestão de Propriedades
- Cadastro de fazendas com nome, localização (lat/lon), área (ha) e cultura
- Edição e exclusão de propriedades
- Visualização detalhada por fazenda

### Monitoramento Climático
- Histórico de dados climáticos por propriedade
- Temperatura, umidade, precipitação e velocidade do vento
- Dados enviados via Simulador IoT

### Sistema de Alertas
- Alertas automáticos gerados pelo backend após análise climática
- Tipos: `CHUVA_INTENSA`, `SECA`, `GRANIZO`, `VENTO_FORTE`, `GEADA`, `INUNDACAO`, `TEMPESTADE`
- Níveis de risco: 🔴 ALTO / 🟡 MÉDIO / 🟢 BAIXO
- Marcação individual ou em massa como lido
- Notificações push locais no dispositivo

### Notificações Push
- Canal dedicado `agroalert` no Android (importância MAX)
- Exibição em tela de bloqueio com som e vibração
- Badge counter no ícone do app
- Abertura direta na tela de alertas ao tocar a notificação

---

## 🗂️ Estrutura do Projeto

```
agroalert-mobile/
├── app/                          # Telas (Expo Router - file-based routing)
│   ├── _layout.tsx               # Layout raiz + proteção de rotas
│   ├── index.tsx                 # Redirect inicial
│   ├── login.tsx                 # Tela de login
│   ├── signup.tsx                # Tela de cadastro
│   ├── dashboard.tsx             # Dashboard principal
│   ├── alertas.tsx               # Lista de alertas
│   ├── propriedades.tsx          # Lista de propriedades
│   ├── propriedade-detalhe.tsx   # Detalhe + dados climáticos
│   ├── propriedade-form.tsx      # Formulário criar/editar
│   └── sobre.tsx                 # Sobre o app + integrantes
│
├── src/
│   ├── components/               # Componentes reutilizáveis
│   │   ├── AlertCard.tsx         # Card de alerta com badge de risco
│   │   ├── ClimaCard.tsx         # Card de dado climático
│   │   ├── PropertyCard.tsx      # Card de propriedade
│   │   ├── RiskBadge.tsx         # Badge ALTO/MÉDIO/BAIXO
│   │   ├── EmptyState.tsx        # Estado vazio genérico
│   │   ├── LoadingOverlay.tsx    # Overlay de carregamento
│   │   └── ui/
│   │       ├── Button.tsx        # Botão customizado
│   │       └── Input.tsx         # Input customizado
│   │
│   ├── features/                 # Hooks de feature (TanStack Query)
│   │   ├── auth/
│   │   │   ├── AuthContext.tsx   # Context de autenticação global
│   │   │   └── useAuth.ts        # Hook de auth
│   │   ├── alertas/
│   │   │   └── useAlertas.ts     # Queries/mutations de alertas
│   │   ├── clima/
│   │   │   └── useClima.ts       # Queries de dados climáticos
│   │   ├── propriedades/
│   │   │   └── usePropriedades.ts # Queries/mutations de propriedades
│   │   └── sobre/
│   │       └── constants.ts      # Versão, integrantes, tech info
│   │
│   ├── firebase/                 # Serviços Firebase
│   │   ├── config.ts             # Inicialização Firebase
│   │   ├── authService.ts        # Login, signup, logout
│   │   ├── alertaService.ts      # CRUD alertas → API
│   │   ├── climaService.ts       # Dados climáticos → API
│   │   └── propriedadeService.ts # CRUD propriedades → API
│   │
│   ├── notifications/
│   │   └── notificationService.ts # Push notifications (Expo)
│   │
│   ├── services/
│   │   └── api.ts                # Cliente HTTP central (fetch + JWT)
│   │
│   ├── types/
│   │   └── index.ts              # Tipos globais + tema + QueryKeys
│   │
│   └── utils/
│       └── firebaseErrors.ts     # Tradução de erros Firebase PT-BR
│
├── app.json                      # Configuração Expo
├── eas.json                      # Configuração EAS Build
├── package.json
└── tsconfig.json
```

---

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Expo Go app instalado no celular **ou** emulador Android/iOS
- Conta Firebase configurada (ou usar as credenciais do projeto)

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/ranaldo-silva/agroalert-mobile.git
cd agroalert-mobile

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

### Executando no celular (Expo Go)

```bash
npm start
# Escaneie o QR code com o app Expo Go (Android) ou a câmera (iOS)
```

### Executando no emulador Android

```bash
npm run android
# Requer Android Studio + emulador configurado
```

### Build APK (produção)

```bash
# Requer conta EAS / Expo Application Services
npm install -g eas-cli
eas build --platform android --profile preview
```

---

## 🧪 Como Testar

### 1. Fluxo de Autenticação

1. Abra o app → tela de Login
2. Toque em **"Criar conta"** → preencha nome, e-mail e senha (mín. 6 caracteres)
3. Após cadastro, você será redirecionado ao Dashboard automaticamente
4. Para testar logout: vá em **"Sobre"** → botão Sair

### 2. Cadastro de Propriedade

1. Na aba **Propriedades** → toque no botão **"+"**
2. Preencha: nome da fazenda, latitude, longitude, área (ha) e cultura
3. Salve → a propriedade aparece na lista
4. Toque na propriedade para ver o detalhe com dados climáticos

> **Coordenadas de teste (Sudeste do Brasil):**  
> Latitude: `-22.9068`, Longitude: `-43.1729` (Rio de Janeiro)  
> Latitude: `-23.5505`, Longitude: `-46.6333` (São Paulo)

### 3. Simulação de Dados IoT

Use o **Simulador IoT** (arquivo `simulador-iot.html`) para enviar dados climáticos:

1. Abra o HTML no navegador
2. Faça login com sua conta do AgroAlert
3. Selecione uma propriedade cadastrada
4. Ajuste os valores de temperatura, umidade, precipitação e vento
5. Clique em **"Enviar Dado Climático"**
6. O backend processa e gera alertas automaticamente se os valores forem críticos

### 4. Verificação de Alertas

1. Após enviar dados pelo simulador, vá na aba **Alertas** do app
2. Novos alertas aparecem com badge colorido (🔴 ALTO / 🟡 MÉDIO / 🟢 BAIXO)
3. Toque em um alerta para marcá-lo como lido
4. Use **"Marcar todos como lidos"** para limpar a lista

### 5. Notificações Push

1. Na primeira abertura, autorize as notificações quando solicitado
2. Envie um dado climático crítico pelo simulador (ex: temperatura > 45°C)
3. Uma notificação aparecerá na tela do celular mesmo com o app fechado

### Credenciais de Teste

```
Email:  teste@agroalert.com
Senha:  agroalert123
```

> ⚠️ Se a API estiver em "cold start" (Render.com free tier), a primeira requisição pode demorar ~30s.

---

## 🔌 API Endpoints

A API backend está disponível em: `https://api-agro-alert.onrender.com`

Todas as rotas requerem header `Authorization: Bearer <Firebase JWT Token>`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `POST` | `/api/agricultores` | Cadastrar agricultor |
| `GET` | `/api/propriedades` | Listar propriedades do usuário |
| `POST` | `/api/propriedades` | Criar propriedade |
| `PUT` | `/api/propriedades/{id}` | Atualizar propriedade |
| `DELETE` | `/api/propriedades/{id}` | Deletar propriedade |
| `GET` | `/api/alertas` | Listar alertas (filtro por `?nivel=ALTO`) |
| `GET` | `/api/alertas/propriedade/{id}` | Alertas por propriedade |
| `PATCH` | `/api/alertas/{id}/lido` | Marcar alerta como lido |
| `PATCH` | `/api/alertas/lidos` | Marcar todos como lidos |
| `POST` | `/api/dados-climaticos` | Enviar dado climático (IoT) |
| `GET` | `/api/dados-climaticos/propriedade/{id}` | Histórico climático |

---

## 🎨 Design System

| Token | Valor | Uso |
|-------|-------|-----|
| `primary` | `#1B5E20` | Headers, botões principais |
| `primary2` | `#2E7D32` | Elementos secundários verdes |
| `accent` | `#8BC34A` | Destaques, ícones |
| `danger` | `#C62828` | Alertas ALTO risco |
| `warn` | `#F57F17` | Alertas MÉDIO risco |
| `accentDark` | `#558B2F` | Alertas BAIXO risco |

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Framework | React Native + Expo | ~56.x |
| Linguagem | TypeScript | ~6.x |
| Navegação | Expo Router (file-based) | ~56.2 |
| Estado/Cache | TanStack Query | v5 |
| Autenticação | Firebase Auth | v12 |
| HTTP Client | Fetch API (wrapper customizado) | — |
| Notificações | Expo Notifications | ~56.x |
| Gradientes | expo-linear-gradient | ~56.x |
| Ícones | @expo/vector-icons | ^15 |
| Toasts | react-native-toast-message | ^2.3 |

---

## 📊 Modelo de Negócio

### Problema
Pequenos agricultores brasileiros perdem bilhões anualmente por falta de acesso a informações climáticas em tempo real adequadas à sua realidade local e ao tipo de cultura.

### Solução
Sistema integrado IoT + Mobile + Cloud que monitora condições climáticas em tempo real e envia alertas personalizados por fazenda e cultura, permitindo ações preventivas.

### Público-Alvo
- Pequenos e médios produtores rurais (agricultura familiar e semimecanizada)
- Cooperativas agrícolas
- Agrônomos e consultores rurais

### Proposta de Valor
- **Alertas preditivos** baseados em dados reais do campo, não de estações meteorológicas distantes
- **Interface simples** pensada para agricultores com baixa familiaridade tecnológica
- **Notificações em tempo real** mesmo com o celular na gaveta
- **Histórico climático** para análise de padrões sazonais

### Canais
- App Android (Google Play)
- Parceria com cooperativas agrícolas
- Revendedores de insumos agrícolas

### Modelo de Receita (proposto)
| Plano | Propriedades | Preço/mês |
|-------|-------------|-----------|
| Básico | Até 2 propriedades | Gratuito |
| Produtor | Até 10 propriedades | R$ 49,90 |
| Cooperativa | Ilimitado + API | R$ 299,90 |

---

## 📁 Repositórios

| Repositório | Link |
|------------|------|
| Mobile App | [ranaldo-silva/agroalert-mobile](https://github.com/ranaldo-silva/agroalert-mobile) |
| Backend API | [ranaldo-silva/api_agro_alert](https://github.com/ranaldo-silva/api_agro_alert) |

---

## 📄 Licença

Projeto acadêmico desenvolvido para a **FIAP Global Solution 2026/1**.  
Todos os direitos reservados aos integrantes do grupo.

---

*FIAP — Faculdade de Informática e Administração Paulista*  
*Curso: Análise e Desenvolvimento de Sistemas*  
*Global Solution 2026/1 — AgroAlert*
