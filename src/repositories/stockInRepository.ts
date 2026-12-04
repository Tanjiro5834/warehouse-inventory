import { BaseRepository } from "./baseRepository";
import type { StockInRecord } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class StockInRepository extends BaseRepository<StockInRecord> {
  constructor() {
    super(COLLECTIONS.stockInRecords);
  }
}

export const stockInRepository = new StockInRepository();
