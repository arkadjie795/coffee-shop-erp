import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TenantEntity } from '../tenant/tenant.entity'; // <-- Import Tenant

@Entity('inventory')
export class InventoryEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, nullable: true })
  sku: string; 

  @Column()
  name: string;

  @Column({ type: 'int', default: 0 })
  stock_qty: number; 

  @Column({ type: 'int', default: 10 })
  min_stock_alert: number; 

  @Column({ default: 'pcs' })
  unit: string; 

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // === KABEL RELASI BALIKAN KE TENANT (CABANG) ===
  @ManyToOne(() => TenantEntity, (tenant) => tenant.inventoryItems, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tenant_id' }) // Kolom fisik di database
  tenant: TenantEntity;
}