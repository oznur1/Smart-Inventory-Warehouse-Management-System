
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  Check,
} from 'typeorm';

import { Stock } from './stock.entity';

export enum StockReservationStatus {
  ACTIVE = 'ACTIVE',
  RELEASED = 'RELEASED',
  FULFILLED = 'FULFILLED',
  EXPIRED = 'EXPIRED',
}

@Entity('stock_reservations')
@Index(['stockId', 'status'])
@Check('"quantity" > 0')
export class StockReservation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  quantity: number;

  @Column({
    type: 'enum',
    enum: StockReservationStatus,
    default: StockReservationStatus.ACTIVE,
  })
  status: StockReservationStatus;

  @Column({ length: 100 })
  referenceNumber: string;

  @Column({ type: 'text', nullable: true })
  notes: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  expiresAt: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  resolvedAt: Date | null;

  @Column()
  stockId: number;

  @ManyToOne(
    () => Stock,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'stockId' })
  stock: Stock;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
