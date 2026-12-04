import type {
  ItemCategory,
  StockStatus,
  ToolStatus,
  TransactionType,
  UnitOfMeasure,
  UnitType,
} from "./enums";

/** Base shape shared by persisted entities. */
export interface Entity {
  id: string; // crypto.randomUUID()
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

export interface User extends Entity {
  username: string;
  displayName: string;
  /** salt + PBKDF2 hash stored as base64 strings (offline/demo auth only). */
  passwordSalt: string;
  passwordHash: string;
  isAdmin: boolean;
}

export interface Unit extends Entity {
  name: string;
  abbreviation: string;
  unitOfMeasure: UnitOfMeasure;
  unitType: UnitType;
}

export interface Supplier extends Entity {
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}

export interface Technician extends Entity {
  name: string;
  email: string;
  phone: string;
  department: string;
}

export interface Consumable extends Entity {
  name: string;
  sku: string;
  category: ItemCategory; // always ItemCategory.Consumable
  unitId: string; // FK -> Unit
  quantity: number;
  reorderLevel: number;
  supplierId: string | null;
  location: string;
  notes: string;
}

export interface Tool extends Entity {
  name: string;
  sku: string;
  category: ItemCategory; // always ItemCategory.Tool
  status: ToolStatus;
  serialNumber: string;
  supplierId: string | null;
  location: string;
  notes: string;
}

export interface ToolCheckout extends Entity {
  toolId: string;
  technicianId: string;
  checkedOutAt: string; // ISO
  checkedInAt: string | null; // ISO or null while still out
  notes: string;
}

export interface StockInLine {
  id: string;
  consumableId: string;
  quantity: number;
  serials: string[]; // empty for non-serial-tracked items
}

export interface StockInRecord extends Entity {
  reference: string;
  supplierId: string | null;
  receivedAt: string; // ISO
  recordedByUserId: string;
  lines: StockInLine[];
}

export interface StockOutLine {
  id: string;
  consumableId: string;
  quantity: number;
  serials: string[]; // serials that left stock
}

export interface StockOutRecord extends Entity {
  reference: string;
  issuedTo: string;
  issuedAt: string; // ISO
  recordedByUserId: string;
  lines: StockOutLine[];
}

export interface Transaction extends Entity {
  type: TransactionType;
  /** Reference to the originating record (StockIn/StockOut/ToolCheckout id). */
  referenceId: string;
  consumableId: string | null;
  toolId: string | null;
  quantityDelta: number; // signed for consumables; 0 for tool events
  note: string;
  occurredAt: string; // ISO
}
