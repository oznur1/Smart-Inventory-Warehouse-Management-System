
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';

import { WarehouseLocation } from './warehouse-location.entity';

@Entity('warehouses')
@Index(['code'], { unique: true })
export class Warehouse {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 30 })
  code: string;

  @Column({ type: 'text', nullable: true })
  address: string | null;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(
    () => WarehouseLocation,
    (location) => location.warehouse,
  )
  locations: WarehouseLocation[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
