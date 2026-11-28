
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
  Check,
} from 'typeorm';

import { Warehouse } from '../../warehouses/entities/warehouse.entity';
import { TransferItem } from './transfer-item.entity';

export enum TransferStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  IN_TRANSIT = 'IN_TRANSIT',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

@Entity('transfers')
@Index(['transferNumber'], { unique: true })
@Check('"sourceWarehouseId" <> "destinationWarehouseId"')
export class Transfer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  transferNumber: string;

  @Column({
    type: 'enum',
    enum: TransferStatus,
    default: TransferStatus.PENDING,
  })
  status: TransferStatus;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @Column()
  sourceWarehouseId: number;

  @ManyToOne(
    () => Warehouse,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'sourceWarehouseId' })
  sourceWarehouse: Warehouse;

  @Column()
  destinationWarehouseId: number;

  @ManyToOne(
    () => Warehouse,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'destinationWarehouseId' })
  destinationWarehouse: Warehouse;

  @OneToMany(
    () => TransferItem,
    (item) => item.transfer,
  )
  items: TransferItem[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
