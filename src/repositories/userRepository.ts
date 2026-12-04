import { BaseRepository } from "./baseRepository";
import type { User } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class UserRepository extends BaseRepository<User> {
  constructor() {
    super(COLLECTIONS.users);
  }
}

export const userRepository = new UserRepository();
