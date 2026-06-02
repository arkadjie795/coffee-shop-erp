"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1. WAJIB DI BARIS PALING ATAS: Paksa baca .env sebelum modul lain dipanggil
const dotenv = require("dotenv");
dotenv.config({ path: './.env' });
const testing_1 = require("@nestjs/testing");
const request = require("supertest");
const app_module_1 = require("./../src/app.module");
describe('AppController (e2e)', () => {
    let app;
    beforeAll(async () => {
        // Verifikasi teknis: Cetak nilai driver untuk memastikan terbaca
        console.log('DRIVER DATABASE TERDETEKSI:', process.env.DB_TYPE);
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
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
//# sourceMappingURL=app.e2e-spec.js.map