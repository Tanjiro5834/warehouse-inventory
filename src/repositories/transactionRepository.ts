import { BaseRepository } from "./baseRepository";
import type { Transaction } from "../types/models";
import { COLLECTIONS } from "../storage/keys";

class TransactionRepository extends BaseRepository<Transaction> {
  constructor() {
    super(COLLECTIONS.transactions);
  }
}

export const transactionRepository = new TransactionRepository();
