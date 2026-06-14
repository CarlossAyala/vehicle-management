export enum CategoryFlow {
  EXPENSE = "expense",
  INCOME = "income",
}
export enum CategoryType {
  FUEL = "fuel",
  SERVICE = "service",
  EXPENSE = "expense",
  INCOME = "income",
}

export const SYSTEM_CATEGORIES: {
  name: string;
  flow: CategoryFlow;
  type: CategoryType;
}[] = [
  { name: "Fuel", flow: CategoryFlow.EXPENSE, type: CategoryType.FUEL },
  { name: "Gas", flow: CategoryFlow.EXPENSE, type: CategoryType.FUEL },
  { name: "Diesel", flow: CategoryFlow.EXPENSE, type: CategoryType.FUEL },
  { name: "Electric", flow: CategoryFlow.EXPENSE, type: CategoryType.FUEL },

  { name: "Service", flow: CategoryFlow.EXPENSE, type: CategoryType.SERVICE },

  { name: "Expense", flow: CategoryFlow.EXPENSE, type: CategoryType.EXPENSE },
  { name: "Insurance", flow: CategoryFlow.EXPENSE, type: CategoryType.EXPENSE },
  { name: "Toll", flow: CategoryFlow.EXPENSE, type: CategoryType.EXPENSE },
  { name: "Parking", flow: CategoryFlow.EXPENSE, type: CategoryType.EXPENSE },
  { name: "Fine", flow: CategoryFlow.EXPENSE, type: CategoryType.EXPENSE },
  { name: "Rental", flow: CategoryFlow.EXPENSE, type: CategoryType.EXPENSE },

  { name: "Income", flow: CategoryFlow.INCOME, type: CategoryType.INCOME },
  { name: "Rental", flow: CategoryFlow.INCOME, type: CategoryType.INCOME },
  { name: "Freight", flow: CategoryFlow.INCOME, type: CategoryType.INCOME },
];
