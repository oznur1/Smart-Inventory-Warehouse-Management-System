
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  Check,
} from 'typeorm';

@Entity('products')
@Index(['sku'], { unique: true })
@Index(['barcode'], { unique: true })
@Check('"minimumStockLevel" >= 0')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  name: string;

  @Column({ length: 50 })
  sku: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  barcode: string | null;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ length: 100 })
  category: string;

  @Column({ length: 30, default: 'PIECE' })
  unit: string;

  @Column({ type: 'int', default: 0 })
  minimumStockLevel: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
