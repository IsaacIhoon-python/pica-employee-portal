import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, CheckSquare } from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/vouchers', label: 'Vouchers', icon: Receipt },
  { to: '/approvals', label: 'Approvals', icon: CheckSquare },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0">

      {/* Logo / Header */}
      <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
        <img
          src="/logo.png"
          alt="PICA"
          className="w-8 h-8 object-contain"
        />
        <span className="text-xl font-semibold text-pica-dark tracking-tight">
          PICA
        </span>
      </div>

      {/* Navigation */}
      <nav className="px-4 py-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-pica-blue text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

    </aside>
  );
}