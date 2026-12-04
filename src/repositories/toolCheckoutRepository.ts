import { BaseRepository } from "./baseRepository";
import type { ToolCheckout } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class ToolCheckoutRepository extends BaseRepository<ToolCheckout> {
  constructor() {
    super(COLLECTIONS.toolCheckouts);
  }
}

export const toolCheckoutRepository = new ToolCheckoutRepository();
