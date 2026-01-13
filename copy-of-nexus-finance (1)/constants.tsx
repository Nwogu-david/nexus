
import React from 'react';
import { Transaction, TransactionType, TransactionCategory, MarketItem } from './types';

export const MOCK_USER = {
  name: "Manny David",
  email: "manny.david@nexus.io",
  accountNumber: "3094857210",
  balance: 12450.75,
  avatar: "https://picsum.photos/200/200?random=1"
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', title: 'Salary Deposit', amount: 5000, type: TransactionType.CREDIT, category: TransactionCategory.INCOME, date: '2023-11-20' },
  { id: '2', title: 'Monthly Rent', amount: 1200, type: TransactionType.DEBIT, category: TransactionCategory.TRANSFER, date: '2023-11-19' },
  { id: '3', title: 'Supermarket', amount: 156.40, type: TransactionType.DEBIT, category: TransactionCategory.GROCERIES, date: '2023-11-18' },
  { id: '4', title: 'Netflix Subscription', amount: 15.99, type: TransactionType.DEBIT, category: TransactionCategory.ENTERTAINMENT, date: '2023-11-17' },
  { id: '5', title: 'Airtime Topup', amount: 50, type: TransactionType.DEBIT, category: TransactionCategory.AIRTIME, date: '2023-11-16' },
  { id: '6', title: 'Electric Bill', amount: 89.20, type: TransactionType.DEBIT, category: TransactionCategory.ELECTRICITY, date: '2023-11-15' },
];

export const MOCK_MARKET: MarketItem[] = [
  { id: '1', symbol: 'BTC', name: 'Bitcoin', price: 42350.21, change24h: 2.5, icon: '₿' },
  { id: '2', symbol: 'ETH', name: 'Ethereum', price: 2280.45, change24h: -1.2, icon: 'Ξ' },
  { id: '3', symbol: 'SOL', name: 'Solana', price: 98.15, change24h: 5.8, icon: 'S' },
  { id: '4', symbol: 'AAPL', name: 'Apple Inc.', price: 185.92, change24h: 0.4, icon: '' },
  { id: '5', symbol: 'TSLA', name: 'Tesla', price: 238.45, change24h: -3.1, icon: 'T' },
];
