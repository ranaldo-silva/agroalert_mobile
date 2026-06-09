/**
 * Mapeia códigos de erro do Firebase Auth para mensagens amigáveis em português.
 */
const errorMessages: Record<string, string> = {
  // Login
  'auth/invalid-credential': 'E-mail ou senha incorretos.',
  'auth/user-not-found': 'E-mail ou senha incorretos.',
  'auth/wrong-password': 'E-mail ou senha incorretos.',
  'auth/user-disabled': 'Esta conta foi desativada. Entre em contato com o suporte.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns minutos e tente novamente.',

  // Cadastro
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
  'auth/weak-password': 'A senha deve ter pelo menos 6 caracteres.',
  'auth/invalid-email': 'Formato de e-mail inválido.',
  'auth/operation-not-allowed': 'Método de autenticação não habilitado.',

  // Rede
  'auth/network-request-failed': 'Sem conexão com a internet. Verifique sua rede.',

  // Firestore
  'permission-denied': 'Sem permissão para acessar o banco de dados.',
  'unavailable': 'Serviço indisponível. Tente novamente em instantes.',
};

export function getFirebaseErrorMessage(error: any): string {
  if (!error) return 'Ocorreu um erro inesperado. Tente novamente.';

  const code: string = error?.code ?? '';

  if (errorMessages[code]) {
    return errorMessages[code];
  }

  // Fallback: se tiver uma mensagem legível, usa ela
  if (typeof error?.message === 'string' && error.message.length < 120) {
    const msg = error.message.toLowerCase();
    // Interceptar erros comuns do fetch (quando a API está fora do ar ou há erro de CORS)
    if (msg.includes('failed to fetch') || msg.includes('network request failed')) {
      return 'Não foi possível conectar ao servidor. Verifique se a API está rodando.';
    }
    return error.message;
  }

  return 'Ocorreu um erro inesperado. Tente novamente.';
}
