export const ItemCategory = {
  Consumable: "Consumable",
  Tool: "Tool",
} as const;
export type ItemCategory = (typeof ItemCategory)[keyof typeof ItemCategory];

export const StockStatus = {
  InStock: "InStock",
  LowStock: "LowStock",
  OutOfStock: "OutOfStock",
} as const;
export type StockStatus = (typeof StockStatus)[keyof typeof StockStatus];

export const ToolStatus = {
  Available: "Available",
  CheckedOut: "CheckedOut",
  UnderMaintenance: "UnderMaintenance",
  Retired: "Retired",
} as const;
export type ToolStatus = (typeof ToolStatus)[keyof typeof ToolStatus];

export const TransactionType = {
  StockIn: "StockIn",
  StockOut: "StockOut",
  ToolCheckout: "ToolCheckout",
  ToolReturn: "ToolReturn",
} as const;
export type TransactionType =
  (typeof TransactionType)[keyof typeof TransactionType];

export const UnitOfMeasure = {
  Piece: "Piece",
  Kilogram: "Kilogram",
  Gram: "Gram",
  Liter: "Liter",
  Milliliter: "Milliliter",
  Meter: "Meter",
  Box: "Box",
  Pack: "Pack",
} as const;
export type UnitOfMeasure = (typeof UnitOfMeasure)[keyof typeof UnitOfMeasure];

export const UnitType = {
  Weight: "Weight",
  Volume: "Volume",
  Length: "Length",
  Count: "Count",
} as const;
export type UnitType = (typeof UnitType)[keyof typeof UnitType];
