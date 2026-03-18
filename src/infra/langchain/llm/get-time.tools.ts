import { tool } from '@langchain/core/tools';
import { z } from 'zod';

export const getTimeTool = tool(
    async ({ location }) => {
        const time_now = await fetchTime(location);
        return `A hora atual em ${location} é de ${time_now}.`;
    },
    {
        name: 'get_time',
        description: 'Retorna a hora atual de uma cidade/estado.',
        schema: z.object({
            location: z.string().describe('O nome da cidade ou estado para o qual deseja obter a hora.'),
        }),
    },
);

async function fetchTime(location: string): Promise<string> {
    const now = new Date().toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo' });
    return now;
}
