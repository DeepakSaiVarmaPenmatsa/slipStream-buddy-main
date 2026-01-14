// Generate a unique slip code
export const generateSlipCode = (): string => {
  const prefix = 'WS';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp.slice(-4)}-${random}`;
};

// Format date for display
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

// Format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
};

// Slip status types
export type SlipStatus = 'pending' | 'verified' | 'accepted' | 'paid' | 'rejected';

// Item interface
export interface SlipItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  rate: number;
}

// Slip interface
export interface Slip {
  id: string;
  code: string;
  companyName: string;
  workshopName: string;
  workshopPhone: string;
  items: SlipItem[];
  totalAmount: number;
  status: SlipStatus;
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

// Calculate total from items
export const calculateTotal = (items: SlipItem[]): number => {
  return items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
};

// Status colors
export const getStatusColor = (status: SlipStatus): string => {
  const colors: Record<SlipStatus, string> = {
    pending: 'bg-amber-100 text-amber-800 border-amber-200',
    verified: 'bg-blue-100 text-blue-800 border-blue-200',
    accepted: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    paid: 'bg-green-100 text-green-800 border-green-200',
    rejected: 'bg-red-100 text-red-800 border-red-200',
  };
  return colors[status];
};
