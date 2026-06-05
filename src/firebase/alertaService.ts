import { Alerta, NivelRisco } from '@/types';
import { api } from '@/services/api';

const alertaService = {
  async listar(agricultorId: string, nivel?: NivelRisco): Promise<Alerta[]> {
    const query = nivel ? `?nivel=${nivel}` : '';
    const res = await api.get(`/api/alertas${query}`);
    const json = await res.json();
    return json.data;
  },

  async listarPorPropriedade(propriedadeId: string): Promise<Alerta[]> {
    const res = await api.get(`/api/alertas/propriedade/${propriedadeId}`);
    const json = await res.json();
    return json.data;
  },

  async marcarLido(id: string): Promise<void> {
    await api.patch(`/api/alertas/${id}/lido`);
  },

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
