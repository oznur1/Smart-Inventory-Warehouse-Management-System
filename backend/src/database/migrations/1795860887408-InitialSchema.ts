import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1795860887408 implements MigrationInterface {
    name = 'InitialSchema1795860887408'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "products" ("id" SERIAL NOT NULL, "name" character varying(150) NOT NULL, "sku" character varying(50) NOT NULL, "barcode" character varying(100), "description" text, "category" character varying(100) NOT NULL, "unit" character varying(30) NOT NULL DEFAULT 'PIECE', "minimumStockLevel" integer NOT NULL DEFAULT '0', "isActive" boolean NOT NULL DEFAULT true, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "CHK_b0ac7a6835608289efe4ba295b" CHECK ("minimumStockLevel" >= 0), CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_adfc522baf9d9b19cd7d9461b7" ON "products"  ("barcode") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_c44ac33a05b144dd0d9ddcf932" ON "products"  ("sku") `);
        await queryRunner.query(`CREATE TABLE "warehouses" ("id" SERIAL NOT NULL, "name" character varying(100) NOT NULL, "code" character varying(30) NOT NULL, "address" text, "isActive" boolean NOT NULL DEFAULT true, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_56ae21ee2432b2270b48867e4be" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_d8b96d60ff9a288f5ed862280d" ON "warehouses"  ("code") `);
        await queryRunner.query(`CREATE TYPE "public"."warehouse_locations_type_enum" AS ENUM('RECEIVING', 'STORAGE', 'PICKING', 'PACKING', 'SHIPPING', 'RETURNS', 'QUALITY_CONTROL')`);
        await queryRunner.query(`CREATE TABLE "warehouse_locations" ("id" SERIAL NOT NULL, "code" character varying(50) NOT NULL, "name" character varying(100) NOT NULL, "type" "public"."warehouse_locations_type_enum" NOT NULL, "description" text, "isActive" boolean NOT NULL DEFAULT true, "warehouseId" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_03d900f32f1fcd299452d9eee7f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_20b2b8bea7b6b3f39b0a441d50" ON "warehouse_locations"  ("warehouseId", "code") `);
        await queryRunner.query(`CREATE TABLE "stocks" ("id" SERIAL NOT NULL, "quantity" integer NOT NULL DEFAULT '0', "reservedQuantity" integer NOT NULL DEFAULT '0', "minimumStockLevel" integer NOT NULL DEFAULT '0', "productId" integer NOT NULL, "warehouseLocationId" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "CHK_454d48619bf5d7b9f9919c19cd" CHECK ("minimumStockLevel" >= 0), CONSTRAINT "CHK_0912b3f70cbb6afa50f6e66581" CHECK ("reservedQuantity" <= "quantity"), CONSTRAINT "CHK_ba9becbf033713206c229404bd" CHECK ("reservedQuantity" >= 0), CONSTRAINT "CHK_fd982930546a4626d6373e5a64" CHECK ("quantity" >= 0), CONSTRAINT "PK_b5b1ee4ac914767229337974575" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_b6a5bca8c7db63f128169b8fab" ON "stocks"  ("productId", "warehouseLocationId") `);
        await queryRunner.query(`CREATE TYPE "public"."stock_reservations_status_enum" AS ENUM('ACTIVE', 'RELEASED', 'FULFILLED', 'EXPIRED')`);
        await queryRunner.query(`CREATE TABLE "stock_reservations" ("id" SERIAL NOT NULL, "quantity" integer NOT NULL, "status" "public"."stock_reservations_status_enum" NOT NULL DEFAULT 'ACTIVE', "referenceNumber" character varying(100) NOT NULL, "notes" text, "expiresAt" TIMESTAMP WITH TIME ZONE, "resolvedAt" TIMESTAMP WITH TIME ZONE, "stockId" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "CHK_31da93561fc82b70b8533316ae" CHECK ("quantity" > 0), CONSTRAINT "PK_46ec0f5605d70f64654ad4e7bd9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_fb0608c81e4a45d88b1a009c01" ON "stock_reservations"  ("stockId", "status") `);
        await queryRunner.query(`CREATE TYPE "public"."transfers_status_enum" AS ENUM('PENDING', 'APPROVED', 'IN_TRANSIT', 'COMPLETED', 'CANCELLED')`);
        await queryRunner.query(`CREATE TABLE "transfers" ("id" SERIAL NOT NULL, "transferNumber" character varying(50) NOT NULL, "status" "public"."transfers_status_enum" NOT NULL DEFAULT 'PENDING', "notes" text, "sourceWarehouseId" integer NOT NULL, "destinationWarehouseId" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "CHK_362c02ce158b1fb521ff99dbdd" CHECK ("sourceWarehouseId" <> "destinationWarehouseId"), CONSTRAINT "PK_f712e908b465e0085b4408cabc3" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_0333218b127ac6dbb3f7eac3bf" ON "transfers"  ("transferNumber") `);
        await queryRunner.query(`CREATE TABLE "transfer_items" ("id" SERIAL NOT NULL, "quantity" integer NOT NULL, "transferId" integer NOT NULL, "productId" integer NOT NULL, "sourceStockId" integer NOT NULL, "destinationStockId" integer NOT NULL, CONSTRAINT "CHK_32430e4ac1e9848ace0d229a00" CHECK ("sourceStockId" <> "destinationStockId"), CONSTRAINT "CHK_3814036d2f0aa9a9cd79a0b07a" CHECK ("quantity" > 0), CONSTRAINT "PK_d7258a0518246eabb01bffd56a9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_2969087f09e4310cd4056a7a24" ON "transfer_items"  ("transferId", "productId") `);
        await queryRunner.query(`CREATE TYPE "public"."stock_movements_movementtype_enum" AS ENUM('IN', 'OUT', 'ADJUSTMENT')`);
        await queryRunner.query(`CREATE TABLE "stock_movements" ("id" SERIAL NOT NULL, "movementType" "public"."stock_movements_movementtype_enum" NOT NULL, "quantity" integer NOT NULL, "referenceNumber" character varying(100), "notes" text, "stockId" integer NOT NULL, "transferItemId" integer, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "CHK_e48ff52e432dac6430ad1dfed7" CHECK ("quantity" > 0), CONSTRAINT "PK_57a26b190618550d8e65fb860e7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_fab0a9b69165947aadd75d907b" ON "stock_movements"  ("transferItemId") `);
        await queryRunner.query(`CREATE INDEX "IDX_c878c41ae0fbed1fc47d5a0aa7" ON "stock_movements"  ("stockId", "createdAt") `);
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "firstName" character varying(100) NOT NULL, "lastName" character varying(100) NOT NULL, "email" character varying(150) NOT NULL, "password" character varying(255) NOT NULL, "isActive" boolean NOT NULL DEFAULT true, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users"  ("email") `);
        await queryRunner.query(`CREATE TABLE "roles" ("id" SERIAL NOT NULL, "code" character varying(50) NOT NULL, "name" character varying(100) NOT NULL, "description" text, "isActive" boolean NOT NULL DEFAULT true, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_c1433d71a4838793a49dcad46ab" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_f6d54f95c31b73fb1bdd8e91d0" ON "roles"  ("code") `);
        await queryRunner.query(`CREATE TABLE "user_roles" ("userId" integer NOT NULL, "roleId" integer NOT NULL, CONSTRAINT "PK_88481b0c4ed9ada47e9fdd67475" PRIMARY KEY ("userId", "roleId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_472b25323af01488f1f66a06b6" ON "user_roles"  ("userId") `);
        await queryRunner.query(`CREATE INDEX "IDX_86033897c009fcca8b6505d6be" ON "user_roles"  ("roleId") `);
        await queryRunner.query(`ALTER TABLE "warehouse_locations" ADD CONSTRAINT "FK_ac9f8443edc269de2443e3bf25b" FOREIGN KEY ("warehouseId") REFERENCES "warehouses"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "stocks" ADD CONSTRAINT "FK_3024bbca6232c8b6efa3ff51028" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "stocks" ADD CONSTRAINT "FK_6159fa9544521d9d1bc420c42e8" FOREIGN KEY ("warehouseLocationId") REFERENCES "warehouse_locations"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "stock_reservations" ADD CONSTRAINT "FK_107269bd5bf48925e4a1ac2b8c6" FOREIGN KEY ("stockId") REFERENCES "stocks"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "transfers" ADD CONSTRAINT "FK_8c8f4def51a0411f95b1b4c8016" FOREIGN KEY ("sourceWarehouseId") REFERENCES "warehouses"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "transfers" ADD CONSTRAINT "FK_f9911ee7d284f6d7eaaacb92547" FOREIGN KEY ("destinationWarehouseId") REFERENCES "warehouses"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "transfer_items" ADD CONSTRAINT "FK_68c98df7d513511ac09e26ca9c3" FOREIGN KEY ("transferId") REFERENCES "transfers"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "transfer_items" ADD CONSTRAINT "FK_05045a77e7c8c080ce93cffc547" FOREIGN KEY ("productId") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "transfer_items" ADD CONSTRAINT "FK_9c2be0b126f2cf09d48cd924cdd" FOREIGN KEY ("sourceStockId") REFERENCES "stocks"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "transfer_items" ADD CONSTRAINT "FK_ad44ecdc3350e88e92bf87631b3" FOREIGN KEY ("destinationStockId") REFERENCES "stocks"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "stock_movements" ADD CONSTRAINT "FK_7d46969a34089aeea345f1f328f" FOREIGN KEY ("stockId") REFERENCES "stocks"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "stock_movements" ADD CONSTRAINT "FK_fab0a9b69165947aadd75d907b0" FOREIGN KEY ("transferItemId") REFERENCES "transfer_items"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "user_roles" ADD CONSTRAINT "FK_472b25323af01488f1f66a06b67" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "user_roles" ADD CONSTRAINT "FK_86033897c009fcca8b6505d6be2" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_roles" DROP CONSTRAINT "FK_86033897c009fcca8b6505d6be2"`);
        await queryRunner.query(`ALTER TABLE "user_roles" DROP CONSTRAINT "FK_472b25323af01488f1f66a06b67"`);
        await queryRunner.query(`ALTER TABLE "stock_movements" DROP CONSTRAINT "FK_fab0a9b69165947aadd75d907b0"`);
        await queryRunner.query(`ALTER TABLE "stock_movements" DROP CONSTRAINT "FK_7d46969a34089aeea345f1f328f"`);
        await queryRunner.query(`ALTER TABLE "transfer_items" DROP CONSTRAINT "FK_ad44ecdc3350e88e92bf87631b3"`);
        await queryRunner.query(`ALTER TABLE "transfer_items" DROP CONSTRAINT "FK_9c2be0b126f2cf09d48cd924cdd"`);
        await queryRunner.query(`ALTER TABLE "transfer_items" DROP CONSTRAINT "FK_05045a77e7c8c080ce93cffc547"`);
        await queryRunner.query(`ALTER TABLE "transfer_items" DROP CONSTRAINT "FK_68c98df7d513511ac09e26ca9c3"`);
        await queryRunner.query(`ALTER TABLE "transfers" DROP CONSTRAINT "FK_f9911ee7d284f6d7eaaacb92547"`);
        await queryRunner.query(`ALTER TABLE "transfers" DROP CONSTRAINT "FK_8c8f4def51a0411f95b1b4c8016"`);
        await queryRunner.query(`ALTER TABLE "stock_reservations" DROP CONSTRAINT "FK_107269bd5bf48925e4a1ac2b8c6"`);
        await queryRunner.query(`ALTER TABLE "stocks" DROP CONSTRAINT "FK_6159fa9544521d9d1bc420c42e8"`);
        await queryRunner.query(`ALTER TABLE "stocks" DROP CONSTRAINT "FK_3024bbca6232c8b6efa3ff51028"`);
        await queryRunner.query(`ALTER TABLE "warehouse_locations" DROP CONSTRAINT "FK_ac9f8443edc269de2443e3bf25b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_86033897c009fcca8b6505d6be"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_472b25323af01488f1f66a06b6"`);
        await queryRunner.query(`DROP TABLE "user_roles"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_f6d54f95c31b73fb1bdd8e91d0"`);
        await queryRunner.query(`DROP TABLE "roles"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_97672ac88f789774dd47f7c8be"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_c878c41ae0fbed1fc47d5a0aa7"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_fab0a9b69165947aadd75d907b"`);
        await queryRunner.query(`DROP TABLE "stock_movements"`);
        await queryRunner.query(`DROP TYPE "public"."stock_movements_movementtype_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_2969087f09e4310cd4056a7a24"`);
        await queryRunner.query(`DROP TABLE "transfer_items"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0333218b127ac6dbb3f7eac3bf"`);
        await queryRunner.query(`DROP TABLE "transfers"`);
        await queryRunner.query(`DROP TYPE "public"."transfers_status_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_fb0608c81e4a45d88b1a009c01"`);
        await queryRunner.query(`DROP TABLE "stock_reservations"`);
        await queryRunner.query(`DROP TYPE "public"."stock_reservations_status_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_b6a5bca8c7db63f128169b8fab"`);
        await queryRunner.query(`DROP TABLE "stocks"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_20b2b8bea7b6b3f39b0a441d50"`);
        await queryRunner.query(`DROP TABLE "warehouse_locations"`);
        await queryRunner.query(`DROP TYPE "public"."warehouse_locations_type_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_d8b96d60ff9a288f5ed862280d"`);
        await queryRunner.query(`DROP TABLE "warehouses"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_c44ac33a05b144dd0d9ddcf932"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_adfc522baf9d9b19cd7d9461b7"`);
        await queryRunner.query(`DROP TABLE "products"`);
    }

}
