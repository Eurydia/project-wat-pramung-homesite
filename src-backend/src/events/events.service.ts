import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { EventModel } from './entities/event.entity.js';
import { Between, MoreThanOrEqual, Repository } from 'typeorm';
import { FindEventDto } from './dto/find-event.dto.js';

const bangkokDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Bangkok',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(EventModel)
    private repo: Repository<EventModel>,
  ) {}

  async create(dto: CreateEventDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async findAll(dto: FindEventDto | undefined) {
    if (dto?.year === undefined) {
      return this.repo.find();
    }
    const year = String(dto.year).padStart(4, '0');
    return this.repo.find({
      where: {
        scheduledDate: Between(`${year}-01-01`, `${year}-12-31`),
      },
    });
  }

  async findUpcoming() {
    const { year, month, day } = Object.fromEntries(
      bangkokDate.formatToParts().map(({ type, value }) => [type, value]),
    );
    return this.findPublic(`${year}-${month}-${day}`);
  }

  async findPublic(fromDate?: string) {
    return this.repo.find({
      select: { id: true, scheduledDate: true, name: true, details: true },
      where: {
        isCancelled: false,
        ...(fromDate ? { scheduledDate: MoreThanOrEqual(fromDate) } : {}),
      },
      order: { scheduledDate: 'ASC', id: 'ASC' },
    });
  }

  async update(id: number, dto: UpdateEventDto) {
    const item = await this.repo.findOneOrFail({ where: { id } });
    const q = this.repo.merge(item, dto);
    return this.repo.save(q);
  }

  async setCancelled(id: number, isCancelled: boolean) {
    const result = await this.repo.update(id, { isCancelled });
    if (!result.affected) throw new NotFoundException('Event not found');
    return this.repo.findOneByOrFail({ id });
  }
}
