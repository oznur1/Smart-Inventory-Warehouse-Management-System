
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  Check,
} from 'typeorm';

import { Stock } from '../../inventory/entities/stock.entity';
import { TransferItem } from '../../transfers/entities/transfer-item.entity';

export enum StockMovementType {
  IN = 'IN',
  OUT = 'OUT',
  ADJUSTMENT = 'ADJUSTMENT',
}

@Entity('stock_movements')
@Index(['stockId', 'createdAt'])
@Index(['transferItemId'])
@Check('"quantity" > 0')
export class StockMovement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: StockMovementType,
  })
  movementType: StockMovementType;

  @Column({ type: 'int' })
  quantity: number;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  referenceNumber: string | null;

  @Column({
    type: 'text',
    nullable: true,
  })
  notes: string | null;

  @Column()
  stockId: number;

  @ManyToOne(
    () => Stock,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'stockId' })
  stock: Stock;

  @Column({
    type: 'int',
    nullable: true,
  })
  transferItemId: number | null;

  @ManyToOne(
    () => TransferItem,
    (transferItem) => transferItem.movements,
    {
      nullable: true,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({ name: 'transferItemId' })
  transferItem: TransferItem | null;

  @CreateDateColumn()
  createdAt: Date;
}
