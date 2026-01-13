
export enum TransactionType {
  DEBIT = 'DEBIT',
  CREDIT = 'CREDIT'
}

export enum TransactionCategory {
  TRANSFER = 'Transfer',
  AIRTIME = 'Airtime',
  ELECTRICITY = 'Electricity',
  GROCERIES = 'Groceries',
  SHOPPING = 'Shopping',
  ENTERTAINMENT = 'Entertainment',
  INCOME = 'Income'
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
}

export interface UserProfile {
  name: string;
  email: string;
  accountNumber: string;
  balance: number;
  avatar: string;
}

export interface MarketItem {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  icon: string;
}

export type View = 'dashboard' | 'transactions' | 'transfer' | 'services' | 'market' | 'profile';
