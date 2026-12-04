export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DomainError";
  }
}

export class InsufficientStockError extends DomainError {
  constructor(
    public itemName: string,
    public requested: number,
    public available: number,
  ) {
    super(
      `Insufficient stock for ${itemName}. Requested: ${requested}, Available: ${available}`,
    );
    this.name = "InsufficientStockError";
  }
}

export class SerialMismatchError extends DomainError {
  constructor(message: string) {
    super(message);
    this.name = "SerialMismatchError";
  }
}

export class AlreadyCheckedOutError extends DomainError {
  constructor(toolName: string) {
    super(`Tool "${toolName}" is already checked out.`);
    this.name = "AlreadyCheckedOutError";
  }
}
