import { EmployeeEntity } from '../hris/employee.entity';
export declare class PayrollEntity {
    id: string;
    employee: EmployeeEntity;
    period_start: string;
    period_end: string;
    total_hours_normal: number;
    total_hours_overtime: number;
    base_pay: number;
    overtime_pay: number;
    total_salary: number;
    status: string;
    created_at: Date;
    updated_at: Date;
}
