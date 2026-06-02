import { PayrollService } from './payroll.service';
export declare class PayrollController {
    private readonly payrollService;
    constructor(payrollService: PayrollService);
    getPayroll(userId: string, startDate: string, endDate: string): Promise<{
        user_id: string;
        period: {
            start: string;
            end: string;
        };
        total_hours_normal: string;
        total_hours_overtime: string;
        base_pay: number;
        overtime_pay: number;
        total_salary: number;
    }>;
}
