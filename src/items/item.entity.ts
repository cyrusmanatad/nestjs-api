import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('items')
export class ItemsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  qty: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'datetime', default: () => 'now()' })
  createdAt: Date;

  @Column({
    type: 'datetime',
    default: () => 'now()',
    onUpdate: 'now()',
  })
  updatedAt: Date;
}
