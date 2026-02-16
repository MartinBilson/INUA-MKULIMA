export interface Product {
  id: string;
  name: string;
  price: number;
  quantity?: number;
}

export interface SelectedProduct extends Product {
  quantity: number;
  total: number;
  deduction: number;
}

export interface User {
  username: string;
  password: string;
  name: string;
  walletBalance: number;
}
