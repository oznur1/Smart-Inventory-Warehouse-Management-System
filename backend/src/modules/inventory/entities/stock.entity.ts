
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

import { Product } from '../../products/entities/product.entity';
import { WarehouseLocation } from '../../warehouses/entities/warehouse-location.entity';

@Entity('stocks')
@Index(['productId', 'warehouseLocationId'], { unique: true })
@Check('"quantity" >= 0')
@Check('"reservedQuantity" >= 0')
@Check('"reservedQuantity" <= "quantity"')
@Check('"minimumStockLevel" >= 0')
export class Stock {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', default: 0 })
  quantity: number;

  @Column({ type: 'int', default: 0 })
  reservedQuantity: number;

  @Column({ type: 'int', default: 0 })
  minimumStockLevel: number;

  @Column()
  productId: number;

  @ManyToOne(
    () => Product,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'productId' })
  product: Product;

  @Column()
  warehouseLocationId: number;

  @ManyToOne(
    () => WarehouseLocation,
    { onDelete: 'RESTRICT' },
  )
  @JoinColumn({ name: 'warehouseLocationId' })
  warehouseLocation: WarehouseLocation;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
