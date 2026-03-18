import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config/dist/config.service';
import { createAgent } from 'langchain'
import { getTemperatureTool } from './get-temperature.tool';
import { getTimeTool } from './get-time.tools';

@Injectable()
export class LlmService {
    private readonly agent;

    constructor(private readonly configService: ConfigService) {
        const model = new ChatGoogleGenerativeAI({
            model: 'gemini-2.5-flash',
            apiKey: this.configService.get<string>('VERTEX_API_KEY'),
            temperature: 1.0,
        });

        this.agent = createAgent({
            model,
            tools: [getTemperatureTool, getTimeTool],
            systemPrompt: `
            Você é um assistente virtual da EXA (Empresa de segurança digital para brasileiros).
            Responda sempre em português do Brasil. Use as tools quando necessário.
            `.trim(),
        });
    }

    async generateReply(userText: string): Promise<string> {
        const response = await this.agent.invoke({
            messages: [
                {
                    role: 'user',
                    content: userText,
                },
            ],
        });

        const lastMessage = response.messages[response.messages.length - 1];

        if (typeof lastMessage.content === 'string') {
            return lastMessage.content;
        }

        return JSON.stringify(lastMessage.content);
    }
}
