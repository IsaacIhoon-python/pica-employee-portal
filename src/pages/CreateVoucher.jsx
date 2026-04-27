import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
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
    type: '', amount: '', description: '', department: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createVoucher({ ...form, amount: Number(form.amount), createdBy: user.username });
    navigate('/vouchers');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />
      <Header />
      <main className="ml-64 p-8">
        <h2 className="text-2xl font-bold mb-6">Create Voucher</h2>
        <Card className="max-w-2xl p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select 
              label="Voucher Type" 
              id="type"
              options={VOUCHER_TYPES}
              value={form.type}
              onChange={e => setForm({ ...form, type: e.target.value })}
              required
            />
            <Input 
              label="Amount (₦)" 
              id="amount" 
              type="number"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
              required
            />
            <Input 
              label="Description" 
              id="description"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              required
            />
            <Input 
              label="Department" 
              id="department"
              value={form.department}
              onChange={e => setForm({ ...form, department: e.target.value })}
              required
            />
            <div className="flex gap-3 pt-2">
              <Button type="submit">Submit for Approval</Button>
              <Button type="button" variant="secondary" onClick={() => navigate('/vouchers')}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}