import { Link } from 'react-router-dom';
import { Receipt, Clock, CheckCircle2, XCircle, ArrowRight, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useVouchers } from '../hooks/useVouchers';
import { VOUCHER_STATUS } from '../utils/constants';
import { formatCurrency } from '../utils/validators';
import AppLayout from '../components/layout/AppLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Dashboard() {
  const { user } = useAuth();
  const { vouchers } = useVouchers();

  const pendingCount = vouchers.filter((v) => v.status === VOUCHER_STATUS.PENDING).length;
  const approvedVouchers = vouchers.filter((v) => v.status === VOUCHER_STATUS.APPROVED);
  const rejectedCount = vouchers.filter((v) => v.status === VOUCHER_STATUS.REJECTED).length;
  const approvedTotal = approvedVouchers.reduce((sum, v) => sum + Number(v.amount || 0), 0);
  const recentVouchers = vouchers.slice(0, 4);

  const stats = [
    { label: 'Total Vouchers', value: vouchers.length, icon: Receipt, color: 'text-pica-blue bg-blue-50' },
    { label: 'Pending Approval', value: pendingCount, icon: Clock, color: 'text-amber-700 bg-amber-50' },
    { label: 'Approved Spend', value: formatCurrency(approvedTotal), icon: CheckCircle2, color: 'text-green-700 bg-green-50' },
    { label: 'Rejected', value: rejectedCount, icon: XCircle, color: 'text-red-700 bg-red-50' },
  ];

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-pica-dark">Dashboard Overview</h2>
          <p className="text-sm text-gray-500 mt-1">
            Track expense vouchers, pending approvals, and approved expenditure.
          </p>
        </div>
        <Link to="/vouchers/create">
          <Button type="button" className="flex items-center gap-2">
            <Plus size={18} /> New Voucher
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="p-5 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${color}`}>
              <Icon size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
              <p className="text-xl font-bold text-pica-dark truncate mt-0.5">{value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-pica-dark">Recent Vouchers</h3>
            <Link
              to="/vouchers"
              className="text-sm text-pica-blue font-medium inline-flex items-center gap-1 hover:underline"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {recentVouchers.length === 0 ? (
            <p className="text-sm text-gray-500 py-6 text-center">No vouchers submitted yet.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentVouchers.map((v) => (
                <div key={v.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 truncate">{v.description}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {v.id} · {v.type} · {v.department}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-semibold text-sm text-gray-900">{formatCurrency(v.amount)}</p>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium ${
                        v.status === VOUCHER_STATUS.APPROVED
                          ? 'bg-green-100 text-green-800'
                          : v.status === VOUCHER_STATUS.REJECTED
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {v.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-pica-dark mb-4">Employee Profile</h3>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">Username</dt>
              <dd className="font-medium text-gray-900">{user?.username || '—'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Employee ID</dt>
              <dd className="font-medium text-gray-900">{user?.employeeId || '—'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Email</dt>
              <dd className="font-medium text-gray-900 break-all">{user?.email || '—'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Phone</dt>
              <dd className="font-medium text-gray-900">{user?.phone || '—'}</dd>
            </div>
          </dl>
          <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col gap-2">
            <Link
              to="/approvals"
              className="text-sm font-medium text-pica-blue hover:underline inline-flex items-center justify-between"
            >
              Review pending approvals ({pendingCount}) <ArrowRight size={14} />
            </Link>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}