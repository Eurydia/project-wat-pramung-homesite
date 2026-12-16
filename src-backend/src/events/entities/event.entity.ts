import { Check, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('events')
@Check(`LENGTH(TRIM("name")) > 0`)
export class EventModel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  name: string;

  @Column('date')
  scheduledDate: string;

  @Column('text', { nullable: true })
  details: string | null;

  @Column('boolean', { default: false })
  isCancelled: boolean;
}
