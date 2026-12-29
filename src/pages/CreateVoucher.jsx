import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import { useVouchers } from '../hooks/useVouchers';
import { VOUCHER_TYPES } from '../utils/constants';
import { useAuth } from '../context/AuthContext';

export default function CreateVoucher() {
  const { createVoucher } = useVouchers();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    type: '',
    amount: '',
    description: '',
    department: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const amount = Number(form.amount);
    if (!form.type) {
      setError('Please select a voucher type.');
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Amount must be greater than zero.');
      return;
    }
    if (!form.description.trim() || !form.department.trim()) {
      setError('Description and department are required.');
      return;
    }

    createVoucher({
      type: form.type,
      amount,
      description: form.description.trim(),
      department: form.department.trim(),
      createdBy: user?.username || user?.employeeId || 'employee',
    });
    navigate('/vouchers');
  };

  return (
    <AppLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-pica-dark">Create Voucher</h2>
        <p className="text-sm text-gray-500 mt-1">
          Submit a new expense voucher for manager review and approval.
        </p>
      </div>

      <Card className="max-w-2xl p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select
            label="Voucher Type"
            id="type"
            options={VOUCHER_TYPES}
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            required
          />
          <Input
            label="Amount (₦)"
            id="amount"
            type="number"
            min="1"
            step="0.01"
            placeholder="e.g. 50000"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <Input
            label="Description"
            id="description"
            placeholder="Brief description of the expense"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <Input
            label="Department"
            id="department"
            placeholder="e.g. IT, Operations, Finance"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit">Submit for Approval</Button>
            <Button type="button" variant="secondary" onClick={() => navigate('/vouchers')}>
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </AppLayout>
  );
}