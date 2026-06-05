import { auth } from '@/firebase/config';

export const BASE_URL = 'https://api-agro-alert.onrender.com';

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

async function apiFetch(endpoint: string, options: FetchOptions = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    });

    clearTimeout(id);

    if (response.status === 401) {
      await auth.signOut();
      throw new Error('Unauthorized');
    }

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
        // Fallback silently if response is not JSON
      }
      throw new Error(errorMessage);
    }

    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

export const api = {
  get: (url: string, options?: FetchOptions) => apiFetch(url, { ...options, method: 'GET' }),
  post: (url: string, body?: any, options?: FetchOptions) => apiFetch(url, { ...options, method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: (url: string, body?: any, options?: FetchOptions) => apiFetch(url, { ...options, method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  patch: (url: string, body?: any, options?: FetchOptions) => apiFetch(url, { ...options, method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  delete: (url: string, options?: FetchOptions) => apiFetch(url, { ...options, method: 'DELETE' }),
};

export default api;
