import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { EmployeeEntity } from '../hris/employee.entity';

@Entity('payrolls')
export class PayrollEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => EmployeeEntity, (employee) => employee.payrolls, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employee_id' })
  employee: EmployeeEntity;

  @Column({ type: 'date' })
  period_start: string;

  @Column({ type: 'date' })
  period_end: string;

  @Column({ type: 'float', default: 0 })
  total_hours_normal: number;

  @Column({ type: 'float', default: 0 })
  total_hours_overtime: number;

  @Column({ type: 'int', default: 0 })
  base_pay: number;

  @Column({ type: 'int', default: 0 })
  overtime_pay: number;

  @Column({ type: 'int', default: 0 })
  total_salary: number;

  @Column({ default: 'PAID' })
  status: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}