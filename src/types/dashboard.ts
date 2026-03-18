export interface DashboardRow {
  id: number;
  orderId: string;
  product: string;
  category: string;
  region: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Cancelled' | 'In Progress';
  customer: string;
}
