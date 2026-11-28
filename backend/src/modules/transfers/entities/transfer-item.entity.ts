
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Check,
  Index,
} from 'typeorm';

import { Transfer } from './transfer.entity';
import { Product } from '../../products/entities/product.entity';
import { Stock } from '../../inventory/entities/stock.entity';
import { StockMovement } from '../../stock-movements/entities/stock-movement.entity';

@Entity('transfer_items')
@Index(['transferId', 'productId'])
@Check('"quantity" > 0')
@Check('"sourceStockId" <> "destinationStockId"')
export class TransferItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  quantity: number;

  @Column()
  transferId: number;

  @ManyToOne(
    () => Transfer,
    (transfer) => transfer.items,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'transferId' })
  transfer: Transfer;

  @Column()
  productId: number;

  @ManyToOne(
    () => Product,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'productId' })
  product: Product;

  @Column()
  sourceStockId: number;

  @ManyToOne(
    () => Stock,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'sourceStockId' })
  sourceStock: Stock;

  @Column()
  destinationStockId: number;

  @ManyToOne(
    () => Stock,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'destinationStockId' })
  destinationStock: Stock;

  @OneToMany(
    () => StockMovement,
    (movement) => movement.transferItem,
  )
  movements: StockMovement[];
}
