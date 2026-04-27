import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';
import { LogOut } from 'lucide-react';

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 ml-64">
      <h1 className="text-lg font-semibold">Welcome, {user?.fullName}</h1>
      <Button variant="secondary" onClick={logout} className="flex items-center gap-2">
        <LogOut size={16} /> Logout
      </Button>
    </header>
  );
}