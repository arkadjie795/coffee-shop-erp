import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { EmployeeEntity } from '../hris/employee.entity';
import { InventoryEntity } from '../inventory/inventory.entity';

@Entity('tenants')
export class TenantEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string; 

  @Column({ unique: true })
  domain: string; 

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // === RELASI: 1 CABANG MEMILIKI BANYAK KARYAWAN ===
  @OneToMany(() => EmployeeEntity, (employee) => employee.tenant)
  employees: EmployeeEntity[];

  // === RELASI: 1 CABANG MEMILIKI BANYAK STOK BARANG ===
  @OneToMany(() => InventoryEntity, (inventory) => inventory.tenant)
  inventoryItems: InventoryEntity[];
}