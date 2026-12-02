import { CheckSquare, LayoutDashboard, ListTodo, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#1b1b18] text-white'
        : 'text-[#52524e] hover:text-[#1b1b18] hover:bg-[#f4f4f0]'
    }`;

  return (
    <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18] flex flex-col">
      <header className="sticky top-0 z-30 border-b border-[#e3e3e0] bg-white/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 font-semibold text-base tracking-tight">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1b1b18] text-white">
                <CheckSquare className="h-4 w-4" />
              </span>
              <span>Task Manager</span>
            </Link>

            <nav className="hidden sm:flex items-center gap-1">
              <NavLink to="/" end className={navLinkClass}>
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </NavLink>
              <NavLink to="/tasks" className={navLinkClass}>
                <ListTodo className="h-4 w-4" />
                Tasks
              </NavLink>
            </nav>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium leading-none">{user?.name}</p>
              <p className="text-xs text-[#706f6c] mt-1">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e3e3e0] px-3 py-1.5 text-sm font-medium text-[#1b1b18] hover:bg-[#f4f4f0] transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="sm:hidden p-2 rounded-lg border border-[#e3e3e0] text-[#1b1b18]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="sm:hidden border-t border-[#e3e3e0] bg-white px-4 py-3 space-y-2">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </NavLink>
            <NavLink to="/tasks" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              <ListTodo className="h-4 w-4" />
              Tasks
            </NavLink>
            <div className="pt-2 border-t border-[#e3e3e0] flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-[#706f6c]">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e3e3e0] px-3 py-1.5 text-sm font-medium"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
