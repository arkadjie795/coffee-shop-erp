import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { PayrollEntity } from '../payroll/payroll.entity';
import { TenantEntity } from '../tenant/tenant.entity';

@Entity('employees')
export class EmployeeEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  position: string;

  @Column({ unique: true })
  pin_code: string;

  // Upah per jam (default Rp 20.000)
  @Column({ type: 'int', default: 20000 })
  hourly_rate: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => PayrollEntity, (payroll) => payroll.employee)
  payrolls: PayrollEntity[];

  @ManyToOne(() => TenantEntity, (tenant) => tenant.employees, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tenant_id' })
  tenant: TenantEntity;
}