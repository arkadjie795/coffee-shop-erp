import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('attendance')
export class AttendanceEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Di SQL Anda memakai nama kolom user_id, jadi kita ikuti
  @Column()
  user_id: string; 

  @Column()
  tenant_id: string;

  @Column({ type: 'timestamp', nullable: true })
  check_in: Date;

  @Column({ type: 'timestamp', nullable: true })
  check_out: Date;

  @Column({ default: false })
  is_mocked_gps: boolean;

  @Column({ default: true })
  is_valid: boolean;

  @CreateDateColumn()
  created_at: Date;
}