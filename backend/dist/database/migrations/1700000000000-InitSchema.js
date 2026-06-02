"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitSchema1700000000000 = void 0;
class InitSchema1700000000000 {
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `);
        await queryRunner.query(`
      CREATE TABLE "tenants" (
        "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying NOT NULL,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_tenants_id" PRIMARY KEY ("id")
      );
    `);
        await queryRunner.query(`
      CREATE TABLE "users" (
        "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
        "tenant_id" UUID NOT NULL,
        "email" character varying NOT NULL,
        "password_hash" character varying NOT NULL,
        "role" character varying NOT NULL,
        "hourly_rate" numeric(10,2) NOT NULL DEFAULT '0',
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "PK_users_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_users_tenant"
          FOREIGN KEY ("tenant_id")
          REFERENCES "tenants"("id")
          ON DELETE CASCADE
      );
    `);
        await queryRunner.query(`
      CREATE TABLE "inventory" (
        "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
        "tenant_id" UUID NOT NULL,
        "name" character varying NOT NULL,
        "stock_qty" numeric(10,2) NOT NULL DEFAULT '0',
        "min_stock_alert" numeric(10,2) NOT NULL,
        "unit" character varying NOT NULL,
        CONSTRAINT "PK_inventory_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_inventory_tenant"
          FOREIGN KEY ("tenant_id")
          REFERENCES "tenants"("id")
          ON DELETE CASCADE
      );
    `);
        await queryRunner.query(`
      CREATE TABLE "products" (
        "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
        "tenant_id" UUID NOT NULL,
        "name" character varying NOT NULL,
        "price" numeric(15,2) NOT NULL,
        CONSTRAINT "PK_products_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_products_tenant"
          FOREIGN KEY ("tenant_id")
          REFERENCES "tenants"("id")
          ON DELETE CASCADE
      );
    `);
        await queryRunner.query(`
      CREATE TABLE "bom" (
        "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
        "product_id" UUID NOT NULL,
        "ingredient_id" UUID NOT NULL,
        "qty_required" numeric(10,2) NOT NULL,
        CONSTRAINT "PK_bom_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_bom_product"
          FOREIGN KEY ("product_id")
          REFERENCES "products"("id")
          ON DELETE CASCADE,
        CONSTRAINT "FK_bom_ingredient"
          FOREIGN KEY ("ingredient_id")
          REFERENCES "inventory"("id")
          ON DELETE RESTRICT
      );
    `);
        await queryRunner.query(`
      CREATE TABLE "orders" (
        "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
        "tenant_id" UUID NOT NULL,
        "cashier_id" UUID NOT NULL,
        "total_amount" numeric(15,2) NOT NULL,
        "payment_method" character varying NOT NULL,
        "synced_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_orders_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_orders_tenant"
          FOREIGN KEY ("tenant_id")
          REFERENCES "tenants"("id")
          ON DELETE CASCADE,
        CONSTRAINT "FK_orders_cashier"
          FOREIGN KEY ("cashier_id")
          REFERENCES "users"("id")
          ON DELETE RESTRICT
      );
    `);
        await queryRunner.query(`
      CREATE TABLE "attendance" (
        "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
        "tenant_id" UUID NOT NULL,
        "user_id" UUID NOT NULL,
        "check_in" TIMESTAMP WITH TIME ZONE NOT NULL,
        "check_out" TIMESTAMP WITH TIME ZONE,
        "is_mocked_gps" boolean NOT NULL DEFAULT false,
        "is_valid" boolean NOT NULL DEFAULT true,
        CONSTRAINT "PK_attendance_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_attendance_tenant"
          FOREIGN KEY ("tenant_id")
          REFERENCES "tenants"("id")
          ON DELETE CASCADE,
        CONSTRAINT "FK_attendance_user"
          FOREIGN KEY ("user_id")
          REFERENCES "users"("id")
          ON DELETE CASCADE
      );
    `);
        const rlsTables = [
            'users',
            'inventory',
            'products',
            'orders',
            'attendance'
        ];
        for (const table of rlsTables) {
            await queryRunner.query(`ALTER TABLE "${table}" ENABLE ROW LEVEL SECURITY;`);
            await queryRunner.query(`ALTER TABLE "${table}" FORCE ROW LEVEL SECURITY;`);
            await queryRunner.query(`
        CREATE POLICY "tenant_isolation_policy"
        ON "${table}"
        USING (
          tenant_id =
          current_setting('app.current_tenant', true)::UUID
        );
      `);
        }
    }
    async down(queryRunner) {
        const rlsTables = [
            'attendance',
            'orders',
            'products',
            'inventory',
            'users'
        ];
        for (const table of rlsTables) {
            await queryRunner.query(`
        DROP POLICY IF EXISTS tenant_isolation_policy
        ON "${table}";
      `);
            await queryRunner.query(`
        ALTER TABLE "${table}"
        DISABLE ROW LEVEL SECURITY;
      `);
        }
        await queryRunner.query(`DROP TABLE IF EXISTS "attendance";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "orders";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "bom";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "products";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "inventory";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "users";`);
        await queryRunner.query(`DROP TABLE IF EXISTS "tenants";`);
    }
}
exports.InitSchema1700000000000 = InitSchema1700000000000;
//# sourceMappingURL=1700000000000-InitSchema.js.map