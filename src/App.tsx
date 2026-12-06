import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
} from "react-router-dom";
import { ToastProvider } from "./components/Toast";
import { useAuth } from "./hooks/useAuth";
import { Button } from "./components/ui/Button";
import { Input } from "./components/ui/Input";
import { ConsumablesPage } from "./pages/ConsumablesPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ToolsPage } from "./pages/ToolsPage";
import { StockInOutPage } from "./pages/StockInOutPage";
import { SuppliersPage } from "./pages/SuppliersPage";
import { TechniciansPage } from "./pages/TechniciansPage";
import { TransactionsPage } from "./pages/TransactionsPage";
import { UsersPage } from "./pages/UsersPage";
import { SettingsPage } from "./pages/SettingsPage";
import { useState } from "react";

function LoginPage({
  onLogin,
}: {
  onLogin: (u: string, p: string) => Promise<boolean>;
}) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await onLogin(username, password);
    if (!success) setError("Invalid credentials");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"
      >
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 shadow-inner">
            <div className="h-6 w-6 rotate-45 transform border-2 border-white bg-white/20"></div>
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Coronacion Tracker
          </h1>
        </div>
        <div className="space-y-4">
          <Input
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error}
          />
          <Button type="submit" className="w-full py-2.5">
            Sign In
          </Button>
        </div>
      </form>
    </div>
  );
}

function AppLayout({ user, onLogout }: { user: any; onLogout: () => void }) {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-500/10"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <aside className="w-72 border-r border-slate-200 bg-white p-6 flex flex-col shadow-sm z-10">
        {/* NEW LOGO & BRANDING */}
        <div className="mb-8 flex items-center gap-3">
          {/* CSS-only Geometric Logo */}
          <img
            src="/coronacion logo.png"
            alt="Logo"
            className="h-10 w-10 rounded-xl object-cover shadow-md"
          />

          <div className="flex flex-col">
            <span className="text-lg font-bold leading-tight tracking-tight text-slate-900">
              Coronacion
            </span>
            <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
              Warehouse
            </span>
          </div>
        </div>

        <nav className="space-y-1.5 flex-1 overflow-y-auto pr-2">
          <NavLink to="/" className={navClass}>
            Dashboard
          </NavLink>
          <NavLink to="/consumables" className={navClass}>
            Consumables
          </NavLink>
          <NavLink to="/tools" className={navClass}>
            Tools
          </NavLink>
          <NavLink to="/stock-in" className={navClass}>
            Stock In
          </NavLink>
          <NavLink to="/stock-out" className={navClass}>
            Stock Out
          </NavLink>
          <NavLink to="/suppliers" className={navClass}>
            Suppliers
          </NavLink>
          <NavLink to="/technicians" className={navClass}>
            Technicians
          </NavLink>
          <NavLink to="/transactions" className={navClass}>
            Transactions
          </NavLink>

          {user.isAdmin && (
            <>
              <div className="my-4 border-t border-slate-200"></div>
              <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Admin Panel
              </div>
              <NavLink to="/users" className={navClass}>
                Users
              </NavLink>
              <NavLink to="/settings" className={navClass}>
                Settings
              </NavLink>
            </>
          )}
        </nav>

        <div className="mt-auto pt-6">
          <div className="mb-4 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200">
            <p className="text-xs text-slate-500">Signed in as</p>
            <p className="truncate text-sm font-semibold text-slate-900">
              {user.displayName}
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={onLogout}
            className="w-full justify-start text-slate-600 hover:text-red-600 hover:bg-red-50"
          >
            <svg
              className="mr-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="mx-auto max-w-6xl">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/consumables" element={<ConsumablesPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/stock-in" element={<StockInOutPage type="in" />} />
            <Route path="/stock-out" element={<StockInOutPage type="out" />} />
            <Route path="/suppliers" element={<SuppliersPage />} />
            <Route path="/technicians" element={<TechniciansPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route
              path="/users"
              element={user.isAdmin ? <UsersPage /> : <Navigate to="/" />}
            />
            <Route
              path="/settings"
              element={user.isAdmin ? <SettingsPage /> : <Navigate to="/" />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const { user, isLoading, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="animate-pulse text-sm font-medium text-slate-400">
          Loading workspace...
        </div>
      </div>
    );
  }

  return (
    <ToastProvider>
      <BrowserRouter>
        {!user ? (
          <LoginPage onLogin={login} />
        ) : (
          <AppLayout user={user} onLogout={logout} />
        )}
      </BrowserRouter>
    </ToastProvider>
  );
}
