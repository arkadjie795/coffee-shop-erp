import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        // Menggunakan operator || (OR) sebagai fallback fail-safe
        type: configService.get<any>('DB_TYPE') || 'mysql',
        host: configService.get<string>('DB_HOST') || 'localhost',
        port: configService.get<number>('DB_PORT') || 3306,
        username: configService.get<string>('DB_USERNAME') || 'root',
        password: configService.get<string>('DB_PASSWORD') || '',
        database: configService.get<string>('DB_DATABASE') || 'coffee_shop_erp',
        autoLoadEntities: true,
        synchronize: true, // Pastikan tabel otomatis terbuat saat test
      }),
    }),
  ],
})
export class DatabaseModule {}