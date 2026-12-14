// src/repositories/brandRepository.ts
import { BaseRepository } from "./baseRepository";
import type { Brand } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class BrandRepository extends BaseRepository<Brand> {
  constructor() {
    super(COLLECTIONS.brands);
  }
}

export const brandRepository = new BrandRepository();
