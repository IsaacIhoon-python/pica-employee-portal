import { Check, X } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useVouchers } from '../hooks/useVouchers';
import { useAuth } from '../context/AuthContext';
import { VOUCHER_STATUS } from '../utils/constants';
import { formatCurrency } from '../utils/validators';

export default function Approvals() {
  const { vouchers, updateStatus } = useVouchers();
  const { user } = useAuth();

  const pendingVouchers = vouchers.filter((v) => v.status === VOUCHER_STATUS.PENDING);
  const processedVouchers = vouchers.filter((v) => v.status !== VOUCHER_STATUS.PENDING);

  const reviewer = user?.username || 'Approver';

  return (
    <AppLayout>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-pica-dark">Approval Workflow</h2>
        <p className="text-sm text-gray-500 mt-1">
          Review pending requests and track approved or rejected decisions.
        </p>
      </div>

      <section className="mb-8">
        <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Pending Review ({pendingVouchers.length})
        </h3>
        <div className="space-y-4">
          {pendingVouchers.length === 0 ? (
            <Card className="p-8 text-center text-gray-500">
              All caught up! No vouchers are pending approval.
            </Card>
          ) : (
            pendingVouchers.map((v) => (
              <Card key={v.id} className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs text-gray-500">{v.id}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-pica-blue font-medium">
                        {v.type}
                      </span>
                    </div>
                    <h4 className="font-semibold text-base text-pica-dark mt-1.5">
                      {v.description}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Amount: <strong className="text-gray-900">{formatCurrency(v.amount)}</strong> · Dept: {v.department} · By: {v.createdBy}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      type="button"
                      onClick={() => updateStatus(v.id, VOUCHER_STATUS.APPROVED, reviewer)}
                      className="flex items-center gap-1.5 text-sm"
                    >
                      <Check size={16} /> Approve
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      onClick={() => updateStatus(v.id, VOUCHER_STATUS.REJECTED, reviewer)}
                      className="flex items-center gap-1.5 text-sm"
                    >
                      <X size={16} /> Reject
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </section>

      {processedVouchers.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
            Processed Decisions ({processedVouchers.length})
          </h3>
          <div className="space-y-3">
            {processedVouchers.map((v) => (
              <Card key={v.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    <span className="font-mono text-xs text-gray-500 mr-2">{v.id}</span>
                    {v.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {formatCurrency(v.amount)} · {v.department}
                    {v.reviewedBy ? ` · Reviewed by ${v.reviewedBy}` : ''}
                  </p>
                </div>
                <span
                  className={`self-start sm:self-auto px-2.5 py-1 rounded-full text-xs font-medium ${
                    v.status === VOUCHER_STATUS.APPROVED
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {v.status}
                </span>
              </Card>
            ))}
          </div>
        </section>
      )}
    </AppLayout>
  );
}