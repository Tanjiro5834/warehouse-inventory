import { BaseRepository } from "./baseRepository";
import type { Supplier } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class SupplierRepository extends BaseRepository<Supplier> {
  constructor() {
    super(COLLECTIONS.suppliers);
  }
}

export const supplierRepository = new SupplierRepository();
