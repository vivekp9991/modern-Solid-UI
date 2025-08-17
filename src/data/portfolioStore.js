/**
 * Portfolio data store using Solid.js reactivity
 */
import { createSignal, createMemo } from 'solid-js';
import { mockHoldings, mockAccounts, mockWatchlist } from './mockData';
import { formatCurrency, formatPercent, parseMoney } from '../utils/formatters';

// Signals for reactive state
const [holdings, setHoldings] = createSignal(mockHoldings);
const [accounts, setAccounts] = createSignal(mockAccounts);
const [watchlist, setWatchlist] = createSignal(mockWatchlist);
const [currentAccount, setCurrentAccount] = createSignal('main');
const [searchTerm, setSearchTerm] = createSignal('');
const [selectedStock, setSelectedStock] = createSignal(null);

// Computed values
const portfolioMetrics = createMemo(() => {
  const holdingsData = holdings();
  
  let totalInvestment = 0;
  let totalValue = 0;
  let totalReturn = 0;
  let totalDividends = 0;
  let largest = { name: '—', value: 0, percentage: 0 };
  
  holdingsData.forEach(holding => {
    const investment = holding.shares * holding.avgCost;
    const value = holding.marketValue;
    const returnAmount = holding.totalReturn;
    const dividends = holding.monthlyDiv * 12;
    
    totalInvestment += investment;
    totalValue += value;
    totalReturn += returnAmount;
    totalDividends += dividends;
    
    if (value > largest.value) {
      largest = {
        name: holding.name,
        value: value,
        percentage: 0 // Will calculate after total
      };
    }
  });
  
  const returnPercentage = totalInvestment ? (totalReturn / totalInvestment) * 100 : 0;
  largest.percentage = totalValue ? (largest.value / totalValue) * 100 : 0;
  
  const avgYield = holdingsData.reduce((sum, h) => sum + (h.currentYield || 0), 0) / holdingsData.length;
  
  return {
    totalInvestment,
    totalValue,
    totalReturn,
    returnPercentage,
    totalDividends,
    positions: holdingsData.length,
    averagePosition: holdingsData.length ? totalValue / holdingsData.length : 0,
    largest,
    averageYield: avgYield || 0,
    beta: 1.15, // Mock beta value
    volatility: 18.2 // Mock volatility
  };
});

const filteredHoldings = createMemo(() => {
  const term = searchTerm().toLowerCase();
  if (!term) return holdings();
  
  return holdings().filter(holding => 
    holding.name.toLowerCase().includes(term) ||
    holding.symbol.toLowerCase().includes(term) ||
    holding.sector.toLowerCase().includes(term)
  );
});

const currentAccountData = createMemo(() => {
  const accountId = currentAccount();
  return accounts().find(acc => acc.id === accountId) || accounts()[0];
});

// Actions
const updateHolding = (symbol, updates) => {
  setHoldings(prev => prev.map(holding => 
    holding.symbol === symbol ? { ...holding, ...updates } : holding
  ));
};

const addHolding = (holding) => {
  setHoldings(prev => [...prev, holding]);
};

const removeHolding = (symbol) => {
  setHoldings(prev => prev.filter(holding => holding.symbol !== symbol));
};

const addToWatchlist = (stock) => {
  setWatchlist(prev => [...prev, stock]);
};

const removeFromWatchlist = (symbol) => {
  setWatchlist(prev => prev.filter(stock => stock.symbol !== symbol));
};

const findHoldingByQuery = (query) => {
  const term = query.trim().toLowerCase();
  if (!term) return null;
  
  const holdingsData = holdings();
  
  // Exact symbol match first
  let match = holdingsData.find(h => h.symbol.toLowerCase() === term);
  if (match) return match;
  
  // Then partial name/symbol match
  match = holdingsData.find(h => 
    h.name.toLowerCase().includes(term) || 
    h.symbol.toLowerCase().includes(term)
  );
  
  return match || null;
};

// Initialize store
const init = () => {
  // Any initialization logic can go here
  console.log('Portfolio store initialized');
};

export const portfolioStore = {
  // State
  holdings,
  accounts,
  watchlist,
  currentAccount,
  searchTerm,
  selectedStock,
  
  // Computed
  portfolioMetrics,
  filteredHoldings,
  currentAccountData,
  
  // Actions
  setHoldings,
  setAccounts,
  setWatchlist,
  setCurrentAccount,
  setSearchTerm,
  setSelectedStock,
  updateHolding,
  addHolding,
  removeHolding,
  addToWatchlist,
  removeFromWatchlist,
  findHoldingByQuery,
  init
};