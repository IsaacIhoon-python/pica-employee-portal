import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, CheckSquare, PlusCircle, X } from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/vouchers', label: 'Vouchers', icon: Receipt },
  { to: '/vouchers/create', label: 'Create Voucher', icon: PlusCircle },
  { to: '/approvals', label: 'Approvals', icon: CheckSquare },
];

export default function Sidebar({ isOpen = false, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 z-40 flex flex-col transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="PICA logo" className="w-8 h-8 object-contain" />
            <span className="text-xl font-semibold text-pica-dark tracking-tight">
              PICA Portal
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="px-4 py-4 space-y-1 flex-1" aria-label="Sidebar navigation">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/vouchers'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-pica-blue text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 text-xs text-gray-500">
          Demo mode: data is stored locally in your browser.
        </div>
      </aside>
    </>
  );
}