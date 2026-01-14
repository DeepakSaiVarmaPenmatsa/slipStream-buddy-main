import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Slip, SlipStatus, generateSlipCode } from '@/lib/slipUtils';

interface SlipContextType {
  slips: Slip[];
  addSlip: (slip: Omit<Slip, 'id' | 'code' | 'createdAt' | 'updatedAt'>) => Slip;
  updateSlipStatus: (id: string, status: SlipStatus) => void;
  getSlipByCode: (code: string) => Slip | undefined;
  getSlipsByStatus: (status: SlipStatus) => Slip[];
}

const SlipContext = createContext<SlipContextType | undefined>(undefined);

// Demo data
const demoSlips: Slip[] = [
  {
    id: '1',
    code: 'WS-A1B2-C3D4',
    companyName: 'Steel Solutions Pvt Ltd',
    workshopName: 'Sharma Auto Works',
    workshopPhone: '+91 98765 43210',
    items: [
      { id: '1', name: 'Hex Bolts M10', quantity: 100, unit: 'pcs', rate: 12 },
      { id: '2', name: 'Lock Nuts M10', quantity: 100, unit: 'pcs', rate: 8 },
      { id: '3', name: 'Flat Washers M10', quantity: 200, unit: 'pcs', rate: 3 },
    ],
    totalAmount: 2600,
    status: 'pending',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    code: 'WS-E5F6-G7H8',
    companyName: 'Steel Solutions Pvt Ltd',
    workshopName: 'Kumar Engineering',
    workshopPhone: '+91 98765 12345',
    items: [
      { id: '1', name: 'Allen Bolts M8', quantity: 50, unit: 'pcs', rate: 15 },
      { id: '2', name: 'Spring Washers M8', quantity: 50, unit: 'pcs', rate: 5 },
    ],
    totalAmount: 1000,
    status: 'accepted',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12'),
  },
  {
    id: '3',
    code: 'WS-I9J0-K1L2',
    companyName: 'Steel Solutions Pvt Ltd',
    workshopName: 'Patel Mechanics',
    workshopPhone: '+91 99887 76655',
    items: [
      { id: '1', name: 'Carriage Bolts M12', quantity: 75, unit: 'pcs', rate: 18 },
    ],
    totalAmount: 1350,
    status: 'paid',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-08'),
  },
];

export const SlipProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [slips, setSlips] = useState<Slip[]>(demoSlips);

  const addSlip = (slipData: Omit<Slip, 'id' | 'code' | 'createdAt' | 'updatedAt'>): Slip => {
    const newSlip: Slip = {
      ...slipData,
      id: Date.now().toString(),
      code: generateSlipCode(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setSlips((prev) => [newSlip, ...prev]);
    return newSlip;
  };

  const updateSlipStatus = (id: string, status: SlipStatus) => {
    setSlips((prev) =>
      prev.map((slip) =>
        slip.id === id ? { ...slip, status, updatedAt: new Date() } : slip
      )
    );
  };

  const getSlipByCode = (code: string): Slip | undefined => {
    return slips.find((slip) => slip.code.toLowerCase() === code.toLowerCase());
  };

  const getSlipsByStatus = (status: SlipStatus): Slip[] => {
    return slips.filter((slip) => slip.status === status);
  };

  return (
    <SlipContext.Provider
      value={{ slips, addSlip, updateSlipStatus, getSlipByCode, getSlipsByStatus }}
    >
      {children}
    </SlipContext.Provider>
  );
};

export const useSlips = (): SlipContextType => {
  const context = useContext(SlipContext);
  if (!context) {
    throw new Error('useSlips must be used within a SlipProvider');
  }
  return context;
};
