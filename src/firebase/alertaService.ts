import { Alerta, NivelRisco } from '@/types';
import { api } from '@/services/api';

/**
 * Serviço responsável por buscar e gerenciar os Alertas Meteorológicos.
 * Ele conecta as telas do app com a nossa API para ler os alertas de geada, seca, etc.
 */
const alertaService = {
  // Busca todos os alertas de um agricultor. Permite filtrar apenas alertas graves (ALTO risco, por exemplo).
  async listar(agricultorId: string, nivel?: NivelRisco): Promise<Alerta[]> {
    const query = nivel ? `?nivel=${nivel}` : '';
    const res = await api.get(`/api/alertas${query}`);
    const json = await res.json();
    return json.data;
  },

  // Busca apenas os alertas de uma fazenda (propriedade) específica.
  async listarPorPropriedade(propriedadeId: string): Promise<Alerta[]> {
    const res = await api.get(`/api/alertas/propriedade/${propriedadeId}`);
    const json = await res.json();
    return json.data;
  },

  // Quando o usuário abre um alerta no app, chamamos isso para avisar o sistema que ele já leu.
  // Assim a bolinha vermelha de "novo" some na tela.
  async marcarLido(id: string): Promise<void> {
    await api.patch(`/api/alertas/${id}/lido`);
  },

  // Marca todos os alertas do agricultor como "lidos" de uma vez só.
  async marcarTodosLidos(agricultorId: string): Promise<void> {
    await api.patch('/api/alertas/lidos');
  },

  async seedDemo(
    agricultorId: string,
    propriedades: { id: string; nome: string }[],
  ): Promise<void> {
    console.log('seedDemo desativado (alertas são gerados no backend por análise climática)');
  },
};

export default alertaService;
