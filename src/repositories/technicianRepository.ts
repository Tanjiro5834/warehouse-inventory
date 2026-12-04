import { BaseRepository } from "./baseRepository";
import type { Technician } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class TechnicianRepository extends BaseRepository<Technician> {
  constructor() {
    super(COLLECTIONS.technicians);
  }
}

export const technicianRepository = new TechnicianRepository();
