import {
  Controller,
  Get,
  Header,
  Post,
  Body,
  Param,
  Delete,
  Put,
  ParseIntPipe,
  Cookies,
} from '@nestjs/common';
import { Public } from '@nestjs/authentication';
import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { FindEventDto } from './dto/find-event.dto.js';
import { AuthPipe } from '@/auth/auth.pipe.js';
import type { PublicUser } from '@/users/user.schema.js';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  create(
    @Body() dto: CreateEventDto,
    @Cookies('access_token', AuthPipe) user: PublicUser,
  ) {
    return this.eventsService.create(dto);
  }

  @Get()
  findAll(
    dto: FindEventDto | undefined,
    @Cookies('access_token', AuthPipe) user: PublicUser,
  ) {
    return this.eventsService.findAll(dto);
  }

  @Get('upcoming')
  @Public()
  @Header('Access-Control-Allow-Origin', '*')
  findUpcoming() {
    return this.eventsService.findUpcoming();
  }

  @Get('visitor')
  @Public()
  @Header('Access-Control-Allow-Origin', '*')
  findForVisitors() {
    return this.eventsService.findPublic();
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEventDto,
    @Cookies('access_token', AuthPipe) user: PublicUser,
  ) {
    return this.eventsService.update(id, dto);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Cookies('access_token', AuthPipe) user: PublicUser,
  ) {
    return this.eventsService.setCancelled(id, true);
  }

  @Put(':id/restore')
  restore(
    @Param('id', ParseIntPipe) id: number,
    @Cookies('access_token', AuthPipe) user: PublicUser,
  ) {
    return this.eventsService.setCancelled(id, false);
  }
}
