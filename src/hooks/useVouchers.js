import { useState } from 'react';
import { VOUCHER_STATUS } from '../utils/constants';

const mockVouchers = [
  { id: 1, type: 'Capital Expenditure', amount: 500000, description: 'New Laptops', status: VOUCHER_STATUS.PENDING, createdBy: 'jdoe', department: 'IT' },
  { id: 2, type: 'Overhead Expenditure', amount: 75000, description: 'Office Supplies', status: VOUCHER_STATUS.APPROVED, createdBy: 'jdoe', department: 'Admin' },
];

export const useVouchers = () => {
  const [vouchers, setVouchers] = useState(mockVouchers);

  const createVoucher = (data) => {
    const newVoucher = {
      id: Date.now(),
      ...data,
      status: VOUCHER_STATUS.PENDING
    };
    setVouchers(prev => [newVoucher, ...prev]);
  };

  const updateStatus = (id, status) => {
    setVouchers(prev => prev.map(v => v.id === id ? { ...v, status } : v));
  };

  return { vouchers, createVoucher, updateStatus };
};