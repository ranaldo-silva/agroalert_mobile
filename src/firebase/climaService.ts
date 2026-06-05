import { api } from '@/services/api';
import { DadoClimatico } from '@/types';

const climaService = {
  async getUltimoDadoClimatico(propriedadeId: string): Promise<DadoClimatico | null> {
    try {
      const res = await api.get(`/api/dados-climaticos/propriedade/${propriedadeId}`);
      const json = await res.json();
      
      if (!json.data) return null;
      
      // Se a API retornar um array, pega o mais recente (presumindo que o backend ordene ou o último seja o mais recente)
      // Senão, se retornar um objeto único, retorna ele.
      if (Array.isArray(json.data)) {
        return json.data.length > 0 ? json.data[json.data.length - 1] : null;
      }
      return json.data as DadoClimatico;
    } catch (error) {
      console.error('Erro ao buscar dados climáticos:', error);
      return null;
    }
  },
};

export default climaService;
