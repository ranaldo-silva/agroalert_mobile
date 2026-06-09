import { auth } from '@/firebase/config';

// Endereço principal do nosso servidor online
export const BASE_URL = 'https://api-agro-alert.onrender.com';

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

/**
 * Função central responsável por TODAS as chamadas para a nossa API.
 * Em vez de usarmos o "fetch" solto pelo app, usamos este apiFetch porque ele
 * já resolve várias coisas chatas pra gente de forma automática.
 */
async function apiFetch(endpoint: string, options: FetchOptions = {}) {
  // Se já passar o link completo com http, ele usa. Se passar só o pedaço da rota (ex: /api/clima), ele junta com a BASE_URL.
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
  
  // Por padrão, sempre enviamos os dados em formato JSON
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // INJEÇÃO DE SEGURANÇA: 
  // Pega o usuário logado atualmente no Firebase. 
  // Se existir, pega o token de segurança dele e coloca no cabeçalho da requisição.
  // Assim o backend sabe exatamente quem está fazendo o pedido.
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }

  // Prevenção contra travamentos: 
  // Se a internet estiver lenta e o backend demorar mais de 10 segundos, abortamos a requisição.
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    });

    clearTimeout(id);

    // Se o backend disser que o token expirou ou é inválido (Erro 401),
    // a gente desloga o usuário do app automaticamente por segurança.
    if (response.status === 401) {
      await auth.signOut();
      throw new Error('Unauthorized');
    }

    // TRATAMENTO GLOBAL DE ERROS:
    // Se a resposta falhar (Erro 400, 500, etc), tentamos ler o motivo que o backend enviou
    // para podermos mostrar uma mensagem amigável no celular.
    if (!response.ok) {
      let errorMessage = `Erro na API (${response.status})`;
      try {
        const errorData = await response.json();
        if (errorData.message && errorData.message !== 'No message available') {
          errorMessage = errorData.message;
        } else if (errorData.error) {
          errorMessage = errorData.error;
        }
      } catch (e) {
        // Se a resposta não for um JSON legível (ex: o servidor caiu feio), não quebra o app
      }
      throw new Error(errorMessage);
    }

    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

/**
 * Esse é o objeto que os outros arquivos vão usar.
 * Ele simplifica o uso, deixando a gente escrever só: api.get('/rota') ou api.post('/rota', { dados })
 */
export const api = {
  get: (url: string, options?: FetchOptions) => apiFetch(url, { ...options, method: 'GET' }),
  post: (url: string, body?: any, options?: FetchOptions) => apiFetch(url, { ...options, method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: (url: string, body?: any, options?: FetchOptions) => apiFetch(url, { ...options, method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  patch: (url: string, body?: any, options?: FetchOptions) => apiFetch(url, { ...options, method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  delete: (url: string, options?: FetchOptions) => apiFetch(url, { ...options, method: 'DELETE' }),
};

export default api;
