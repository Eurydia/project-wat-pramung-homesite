import { Module } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EventsController } from './events.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventModel } from './entities/event.entity.js';
import { AuthModule } from '@/auth/auth.module.js';

@Module({
  controllers: [EventsController],
  providers: [EventsService],
  imports: [TypeOrmModule.forFeature([EventModel]), AuthModule],
})
export class EventsModule {}
