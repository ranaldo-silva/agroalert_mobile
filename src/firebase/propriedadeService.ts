import { Propriedade, CreatePropriedadeDTO } from '@/types';
import { api } from '@/services/api';

/**
 * Serviço responsável por gerenciar as Fazendas (Propriedades) do usuário.
 * Ele serve como uma ponte: a tela pede para salvar/buscar, e este arquivo
 * faz o pedido real para a nossa API usando as funções facilitadoras que criamos em `api.ts`.
 */
const propriedadeService = {
  // Busca todas as fazendas cadastradas do usuário
  async listar(agricultorId: string): Promise<Propriedade[]> {
    const res = await api.get('/api/propriedades');
    const json = await res.json();
    return json.data;
  },

  // Envia os dados de uma nova fazenda para o backend salvar
  async criar(
    agricultorId: string,
    data: CreatePropriedadeDTO,
  ): Promise<Propriedade> {
    const res = await api.post('/api/propriedades', data);
    const json = await res.json();
    return json.data;
  },

  // Atualiza apenas algumas informações de uma fazenda que já existe
  async atualizar(
    id: string,
    data: Partial<CreatePropriedadeDTO>,
  ): Promise<void> {
    await api.put(`/api/propriedades/${id}`, data);
  },

  // Apaga uma fazenda permanentemente do sistema
  async deletar(id: string): Promise<void> {
    await api.delete(`/api/propriedades/${id}`);
  },
};

export default propriedadeService;
