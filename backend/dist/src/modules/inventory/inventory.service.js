"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryService = void 0;
const common_1 = require("@nestjs/common");
const tenant_rls_service_1 = require("../tenant/tenant-rls.service");
const nestjs_cls_1 = require("nestjs-cls");
let InventoryService = class InventoryService {
    constructor(rlsService, cls) {
        this.rlsService = rlsService;
        this.cls = cls;
    }
    async getInventory() {
        return this.rlsService.execute(async (manager) => {
            return manager.query(`
        SELECT
          id,
          name,
          stock_qty,
          min_stock_alert,
          unit
        FROM inventory
        ORDER BY name ASC
      `);
        });
    }
    async deductInventoryViaBOM(productId, quantityToDeduct) {
        return this.rlsService.execute(async (manager) => {
            const query = `
        WITH RECURSIVE recipe_tree AS (
          SELECT ingredient_id, qty_required
          FROM bom
          WHERE product_id = $1

          UNION ALL

          SELECT b.ingredient_id, b.qty_required * rt.qty_required
          FROM bom b
          INNER JOIN recipe_tree rt
            ON b.product_id = rt.ingredient_id
        )

        UPDATE inventory i
        SET stock_qty = i.stock_qty - (
          SELECT COALESCE(SUM(qty_required), 0) * $2
          FROM recipe_tree
          WHERE ingredient_id = i.id
        )
        WHERE i.id IN (
          SELECT ingredient_id FROM recipe_tree
        )
        RETURNING
          i.id,
          i.name,
          i.stock_qty,
          i.min_stock_alert;
      `;
            const result = await manager.query(query, [
                productId,
                quantityToDeduct,
            ]);
            return result;
        });
    }
};
exports.InventoryService = InventoryService;
exports.InventoryService = InventoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [tenant_rls_service_1.TenantRlsService,
        nestjs_cls_1.ClsService])
], InventoryService);
//# sourceMappingURL=inventory.service.js.map