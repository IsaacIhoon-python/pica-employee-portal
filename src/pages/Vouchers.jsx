import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useVouchers } from '../hooks/useVouchers';
import { Plus } from 'lucide-react';

export default function Vouchers() {
  const { vouchers } = useVouchers();
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />
      <Header />
      <main className="ml-64 p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Voucher List</h2>
          <Button onClick={() => navigate('/vouchers/create')} className="flex items-center gap-2">
            <Plus size={18} /> Create Voucher
          </Button>
        </div>
        <Card className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-4 text-sm font-semibold">Type</th>
                <th className="text-left p-4 text-sm font-semibold">Amount</th>
                <th className="text-left p-4 text-sm font-semibold">Description</th>
                <th className="text-left p-4 text-sm font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {vouchers.map(v => (
                <tr key={v.id} className="border-b last:border-0">
                  <td className="p-4">{v.type}</td>
                  <td className="p-4">₦{v.amount.toLocaleString()}</td>
                  <td className="p-4">{v.description}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      v.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                      v.status === 'Rejected' ? 'bg-red-100 text-red-800' : 
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {v.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </main>
    </div>
  );
}