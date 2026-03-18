import { tool } from '@langchain/core/tools';
import { z } from 'zod';

export const getTemperatureTool = tool(
    async ({ location }) => {
        const temperature = await fetchTemperature(location);
        return `A temperatura atual em ${location} é de ${temperature}°C.`;
    },
    {
        name: 'get_temperature',
        description: 'Retorna a temperatura atual de uma cidade/estado em graus Celsius.',
        schema: z.object({
            location: z.string().describe('O nome da cidade ou estado para o qual deseja obter a temperatura.'),
        }),
    },
);

async function fetchTemperature(location: string): Promise<number> {
    // Simulação de uma chamada a uma API de clima
    const temperature = Math.floor(Math.random() * 16) + 20; // Retorna uma temperatura aleatória entre 20°C e 35°C
    return temperature;
}
