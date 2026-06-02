import { Injectable } from '@nestjs/common';

import { TenantRlsService } from '../tenant/tenant-rls.service';
import { ClsService } from 'nestjs-cls';

@Injectable()
export class InventoryService {
  constructor(
    private readonly rlsService: TenantRlsService,
    private readonly cls: ClsService,
  ) {}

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

  async deductInventoryViaBOM(
    productId: string,
    quantityToDeduct: number,
  ) {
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
}