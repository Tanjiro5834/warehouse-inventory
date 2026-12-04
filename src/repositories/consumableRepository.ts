import { BaseRepository } from "./baseRepository";
import type { Consumable } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class ConsumableRepository extends BaseRepository<Consumable> {
  constructor() {
    super(COLLECTIONS.consumables);
  }
}

export const consumableRepository = new ConsumableRepository();
