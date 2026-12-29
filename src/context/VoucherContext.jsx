import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { VOUCHER_STATUS } from '../utils/constants';

const VOUCHERS_KEY = 'pica_vouchers';

const initialVouchers = [
  {
    id: 'VCH-1001',
    type: 'Capital Expenditure',
    amount: 500000,
    description: 'New engineering laptops and docking stations',
    status: VOUCHER_STATUS.PENDING,
    createdBy: 'jdoe',
    department: 'IT',
    createdAt: '2026-06-02T09:15:00.000Z',
  },
  {
    id: 'VCH-1002',
    type: 'Overhead Expenditure',
    amount: 75000,
    description: 'Quarterly office stationery and printer supplies',
    status: VOUCHER_STATUS.APPROVED,
    createdBy: 'm.okafor',
    department: 'Admin',
    createdAt: '2026-06-01T14:30:00.000Z',
    updatedAt: '2026-06-02T08:00:00.000Z',
  },
  {
    id: 'VCH-1003',
    type: 'Personnel Expenditure',
    amount: 185000,
    description: 'Regional staff training workshop travel',
    status: VOUCHER_STATUS.PENDING,
    createdBy: 'a.bello',
    department: 'Operations',
    createdAt: '2026-06-03T11:20:00.000Z',
  },
];

const VoucherContext = createContext(null);

const loadVouchers = () => {
  try {
    const raw = localStorage.getItem(VOUCHERS_KEY);
    if (!raw) return initialVouchers;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : initialVouchers;
  } catch {
    return initialVouchers;
  }
};

export function VoucherProvider({ children }) {
  const [vouchers, setVouchers] = useState(loadVouchers);

  useEffect(() => {
    try {
      localStorage.setItem(VOUCHERS_KEY, JSON.stringify(vouchers));
    } catch {
      // Ignore storage quota errors in restricted browser modes
    }
  }, [vouchers]);

  const createVoucher = useCallback((data) => {
    const nextNumber = 1001 + Math.floor(Date.now() % 9000);
    const newVoucher = {
      id: `VCH-${nextNumber}`,
      type: data.type,
      amount: Number(data.amount),
      description: data.description.trim(),
      department: data.department.trim(),
      createdBy: data.createdBy || 'employee',
      status: VOUCHER_STATUS.PENDING,
      createdAt: new Date().toISOString(),
    };
    setVouchers((prev) => [newVoucher, ...prev]);
    return newVoucher;
  }, []);

  const updateStatus = useCallback((id, status, reviewedBy = 'Approver') => {
    setVouchers((prev) =>
      prev.map((v) =>
        v.id === id
          ? { ...v, status, reviewedBy, updatedAt: new Date().toISOString() }
          : v
      )
    );
  }, []);

  const resetDemoData = useCallback(() => {
    setVouchers(initialVouchers);
  }, []);

  return (
    <VoucherContext.Provider value={{ vouchers, createVoucher, updateStatus, resetDemoData }}>
      {children}
    </VoucherContext.Provider>
  );
}

export const useVoucherContext = () => {
  const ctx = useContext(VoucherContext);
  if (!ctx) {
    throw new Error('useVouchers must be used within a VoucherProvider');
  }
  return ctx;
};
