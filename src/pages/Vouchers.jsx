import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useVouchers } from '../hooks/useVouchers';
import { VOUCHER_STATUS } from '../utils/constants';
import { formatCurrency } from '../utils/validators';

const STATUS_FILTERS = ['All', VOUCHER_STATUS.PENDING, VOUCHER_STATUS.APPROVED, VOUCHER_STATUS.REJECTED];

export default function Vouchers() {
  const { vouchers } = useVouchers();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vouchers.filter((v) => {
      const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
      const matchesQuery =
        !q ||
        v.id.toLowerCase().includes(q) ||
        v.type.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.department.toLowerCase().includes(q) ||
        v.createdBy.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [vouchers, statusFilter, query]);

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-pica-dark">Voucher List</h2>
          <p className="text-sm text-gray-500 mt-1">
            Browse, search, and filter all submitted expense vouchers.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => navigate('/vouchers/create')}
          className="flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={18} /> Create Voucher
        </Button>
      </div>

      <Card className="p-4 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter vouchers by status">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={statusFilter === status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === status
                  ? 'bg-pica-blue text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, description, dept..."
            aria-label="Search vouchers"
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pica-blue"
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b text-gray-600">
              <tr>
                <th className="text-left p-4 font-semibold">Voucher ID</th>
                <th className="text-left p-4 font-semibold">Type</th>
                <th className="text-left p-4 font-semibold">Description</th>
                <th className="text-left p-4 font-semibold">Department</th>
                <th className="text-left p-4 font-semibold">Amount</th>
                <th className="text-left p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No vouchers match your current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((v) => (
                  <tr key={v.id} className="border-b last:border-0 hover:bg-gray-50/70">
                    <td className="p-4 font-mono text-xs text-gray-600 whitespace-nowrap">{v.id}</td>
                    <td className="p-4 whitespace-nowrap">{v.type}</td>
                    <td className="p-4 text-gray-900">{v.description}</td>
                    <td className="p-4 whitespace-nowrap text-gray-600">{v.department}</td>
                    <td className="p-4 whitespace-nowrap font-semibold">{formatCurrency(v.amount)}</td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          v.status === VOUCHER_STATUS.APPROVED
                            ? 'bg-green-100 text-green-800'
                            : v.status === VOUCHER_STATUS.REJECTED
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </AppLayout>
  );
}