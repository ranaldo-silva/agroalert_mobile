import { Propriedade, CreatePropriedadeDTO } from '@/types';
import { api } from '@/services/api';

const propriedadeService = {
  async listar(agricultorId: string): Promise<Propriedade[]> {
    const res = await api.get('/api/propriedades');
    const json = await res.json();
    return json.data;
  },

  async criar(
    agricultorId: string,
    data: CreatePropriedadeDTO,
  ): Promise<Propriedade> {
    const res = await api.post('/api/propriedades', data);
    const json = await res.json();
    return json.data;
  },

  async atualizar(
    id: string,
    data: Partial<CreatePropriedadeDTO>,
  ): Promise<void> {
    await api.put(`/api/propriedades/${id}`, data);
  },

  async deletar(id: string): Promise<void> {
    await api.delete(`/api/propriedades/${id}`);
  },
};

export default propriedadeService;
