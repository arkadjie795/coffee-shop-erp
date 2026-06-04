import { Injectable, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';
import * as crypto from 'crypto';
import { EmployeeEntity } from './employee.entity'; // Tambahan kita

@Injectable()
export class HrisService {
  constructor(
    private readonly cls: ClsService,
    private readonly rlsService: TenantRlsService,
    @InjectRepository(EmployeeEntity)
    private employeeRepository: Repository<EmployeeEntity>, // Tambahan kita
  ) {}

  // ==========================================
  // FITUR 1: REKRUT KARYAWAN (TAMBAHAN KITA)
  // ==========================================
  async createEmployee(name: string, position: string, pin_code: string, tenant_id: string) {
    const existingPin = await this.employeeRepository.findOne({ where: { pin_code } });
    if (existingPin) {
      throw new ConflictException(`Gagal! PIN ${pin_code} sudah dipakai karyawan lain.`);
    }

    const newEmployee = this.employeeRepository.create({
      name,
      position,
      pin_code,
      tenant: { id: tenant_id }, 
    });

    await this.employeeRepository.save(newEmployee);
    return {
      message: `Berhasil merekrut ${position} baru untuk cabang tersebut!`,
      data: newEmployee,
    };
  }

  // ==========================================
  // FITUR 2: ABSENSI CANGGIH (BAWAAN ANDA)
  // ==========================================
  private generateTOTP(secret: string): string {
    const timeStep = Math.floor(Date.now() / 30000);
    const data = Buffer.from(timeStep.toString());
    const hash = crypto.createHmac('sha256', secret).update(data).digest('hex');
    return (parseInt(hash.substring(0, 8), 16) % 1000000).toString().padStart(6, '0');
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  async getDynamicQR() {
    const tenantId = this.cls.get('tenantId');
    const token = this.generateTOTP(tenantId);
    return {
      qr_token: token,
      expires_in: 30 - (Math.floor(Date.now() / 1000) % 30),
    };
  }

  async submitAttendance(token: string, lat: number, lng: number, isMocked: boolean) {
    const tenantId = this.cls.get('tenantId');
    const userId = this.cls.get('userId');

    if (isMocked) {
      throw new BadRequestException('Aplikasi Fake GPS Terdeteksi! Absensi Ditolak.');
    }

    const expectedToken = this.generateTOTP(tenantId);
    if (token !== expectedToken) {
      throw new BadRequestException('QR Code tidak valid atau sudah kedaluwarsa.');
    }

    const storeLat = -6.2088; // Koordinat Toko
    const storeLng = 106.8456;
    const distance = this.calculateDistance(storeLat, storeLng, lat, lng);

    if (distance > 50) {
      throw new BadRequestException(`Anda berada di luar radius toko (${Math.round(distance)} meter).`);
    }

    return this.rlsService.execute(async (manager) => {
      const result = await manager.query(
        `INSERT INTO attendance (tenant_id, user_id, check_in, is_mocked_gps, is_valid)
         VALUES ($1, $2, NOW(), $3, true)
         RETURNING id, check_in`,
        [tenantId, userId, isMocked],
      );
      return { message: 'Absensi berhasil', data: result };
    });
  }
}