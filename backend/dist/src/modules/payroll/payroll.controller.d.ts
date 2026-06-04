import { PayrollService } from './payroll.service';
export declare class PayrollController {
    private readonly payrollService;
    constructor(payrollService: PayrollService);
    generatePayroll(body: {
        employee_id: string;
        start_date: string;
        end_date: string;
    }): Promise<{
        message: string;
        data: import("./payroll.entity").PayrollEntity;
    }>;
}
