import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useVouchers } from '../hooks/useVouchers';
import { VOUCHER_STATUS } from '../utils/constants';

export default function Approvals() {
  const { vouchers, updateStatus } = useVouchers();
  const pendingVouchers = vouchers.filter(v => v.status === VOUCHER_STATUS.PENDING);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />
      <Header />
      <main className="ml-64 p-8">
        <h2 className="text-2xl font-bold mb-6">Approval Workflow</h2>
        <div className="space-y-4">
          {pendingVouchers.length === 0 && (
            <Card className="p-8 text-center text-gray-500">No vouchers pending approval</Card>
          )}
          {pendingVouchers.map(v => (
            <Card key={v.id} className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg">{v.type}</h3>
                  <p className="text-gray-600 mt-1">{v.description}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Amount: ₦{v.amount.toLocaleString()} | Dept: {v.department} | By: {v.createdBy}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => updateStatus(v.id, VOUCHER_STATUS.APPROVED)}>
                    Approve
                  </Button>
                  <Button variant="danger" onClick={() => updateStatus(v.id, VOUCHER_STATUS.REJECTED)}>
                    Reject
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}