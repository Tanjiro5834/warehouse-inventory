import { BaseRepository } from "./baseRepository";
import type { Tool } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class ToolRepository extends BaseRepository<Tool> {
  constructor() {
    super(COLLECTIONS.tools);
  }
}

export const toolRepository = new ToolRepository();
