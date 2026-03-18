import { Module } from '@nestjs/common';
import { ChatbotController } from './chatbot.controller';
import { ChatbotService } from './chatbot.service';
import { ConfigModule } from '@nestjs/config/dist/config.module';
import { LlmService } from 'src/infra/langchain/llm/llm.service';

@Module({
  imports: [ConfigModule],
  controllers: [ChatbotController],
  providers: [ChatbotService, LlmService],
})
export class ChatbotModule {}
