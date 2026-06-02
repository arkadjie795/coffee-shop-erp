// 1. WAJIB DI BARIS PALING ATAS: Paksa baca .env sebelum modul lain dipanggil
import * as dotenv from 'dotenv';
dotenv.config({ path: './.env' }); 

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request = require('supertest');
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Verifikasi teknis: Cetak nilai driver untuk memastikan terbaca
    console.log('DRIVER DATABASE TERDETEKSI:', process.env.DB_TYPE);

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

 it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(404); // Ubah menjadi 404 karena route '/' memang tidak kita buat
  });
});