export declare class AttendanceEntity {
    id: string;
    user_id: string;
    tenant_id: string;
    check_in: Date;
    check_out: Date;
    is_mocked_gps: boolean;
    is_valid: boolean;
    created_at: Date;
}
