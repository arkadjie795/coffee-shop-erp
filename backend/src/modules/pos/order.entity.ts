import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TenantEntity } from '../tenant/tenant.entity';
import { EmployeeEntity } from '../hris/employee.entity';

@Entity('orders')
export class OrderEntity {
  @PrimaryGeneratedColumn('uuid') // Tetap pakai ini, tapi TypeORM mengizinkan kita memasukkan ID manual dari Frontend
  id: string;

  @Column({ type: 'int', default: 0 })
  total_amount: number;

  @Column({ nullable: true })
  payment_method: string; // Sesuai dengan SQL Anda

  @Column({ type: 'timestamp', nullable: true })
  synced_at: Date; // Waktu sinkronisasi ke server

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => TenantEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tenant_id' })
  tenant: TenantEntity;

  @ManyToOne(() => EmployeeEntity, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'cashier_id' })
  cashier: EmployeeEntity;
}