import { BaseRepository } from "./baseRepository";
import type { StockOutRecord } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class StockOutRepository extends BaseRepository<StockOutRecord> {
  constructor() {
    super(COLLECTIONS.stockOutRecords);
  }
}

export const stockOutRepository = new StockOutRepository();
