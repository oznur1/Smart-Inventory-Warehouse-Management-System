
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import { Warehouse } from './warehouse.entity';

export enum WarehouseLocationType {
  RECEIVING = 'RECEIVING',
  STORAGE = 'STORAGE',
  PICKING = 'PICKING',
  PACKING = 'PACKING',
  SHIPPING = 'SHIPPING',
  RETURNS = 'RETURNS',
  QUALITY_CONTROL = 'QUALITY_CONTROL',
}

@Entity('warehouse_locations')
@Index(['warehouseId', 'code'], { unique: true })
export class WarehouseLocation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  code: string;

  @Column({ length: 100 })
  name: string;

  @Column({
    type: 'enum',
    enum: WarehouseLocationType,
  })
  type: WarehouseLocationType;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ default: true })
  isActive: boolean;

  @Column()
  warehouseId: number;

  @ManyToOne(
    () => Warehouse,
    (warehouse) => warehouse.locations,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'warehouseId' })
  warehouse: Warehouse;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
