import { Body, Controller, Post } from '@nestjs/common';
import { ChatbotService } from './chatbot.service';
import { IncomingMessageDto } from 'src/dto/incoming-message.dto';

@Controller('webhook/messages')
export class ChatbotController {
    constructor(private readonly chatbotService: ChatbotService) {}

    @Post()
    async receiveMessage(@Body() incomingMessage: IncomingMessageDto): Promise<{ userId: string; text: string }> {
        return this.chatbotService.handleMessage(incomingMessage);
    }
}
