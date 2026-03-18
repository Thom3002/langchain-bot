import { Injectable } from '@nestjs/common';
import { IncomingMessageDto } from 'src/dto/incoming-message.dto';
import { LlmService } from 'src/infra/langchain/llm/llm.service';


@Injectable()
export class ChatbotService {
    constructor(private readonly llmService: LlmService) {}

    async handleMessage(incomingMessage: IncomingMessageDto): Promise<{ userId: string; text: string }> {
        const answer = await this.llmService.generateReply(incomingMessage.text);

        return {
            userId: incomingMessage.userId,
            text: answer,
        };
    }
}
