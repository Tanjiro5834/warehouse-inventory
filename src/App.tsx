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
import { BrandsPage } from "./pages/BrandsPage"; // Updated import
import { TechniciansPage } from "./pages/TechniciansPage";
import { TransactionsPage } from "./pages/TransactionsPage";
import { UsersPage } from "./pages/UsersPage";
import { SettingsPage } from "./pages/SettingsPage";
import { useState } from "react";
// Import icons from lucide-react
import {
  LayoutDashboard,
  Package,
  Wrench,
  ArrowDownToLine,
  ArrowUpFromLine,
  Tag, // Changed Truck to Tag
  Users,
  History,
  ShieldAlert,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

// ... (LoginPage component remains exactly the same) ...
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
          <img
            src="/coronacion-logo.png"
            alt="Logo"
            className="h-12 w-12 rounded-xl object-cover shadow-md"
          />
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
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-500/10"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    // Outer container: Fixed to screen height, no scroll
    <div className="flex h-screen w-full overflow-hidden bg-slate-50/50">
      {/* SIDEBAR */}
      <aside
        className={`${
          isSidebarOpen ? "w-72" : "w-0"
        } relative flex flex-col border-r border-slate-200 bg-white shadow-sm transition-all duration-300 ease-in-out z-20 overflow-hidden shrink-0`}
      >
        <div className="flex w-72 flex-1 flex-col p-6 overflow-hidden">
          <div className="mb-8 flex items-center gap-3 shrink-0">
            <img
              src="/coronacion-logo.png"
              alt="Logo"
              className="h-10 w-10 shrink-0 rounded-xl object-cover shadow-md"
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

          {/* Sidebar Nav: Scrollable if menu gets too long */}
          <nav className="flex-1 space-y-1.5 overflow-y-auto pr-2 min-h-0">
            <NavLink to="/" className={navClass}>
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </NavLink>
            <NavLink to="/consumables" className={navClass}>
              <Package className="h-4 w-4" /> Consumables
            </NavLink>
            <NavLink to="/tools" className={navClass}>
              <Wrench className="h-4 w-4" /> Tools
            </NavLink>
            <NavLink to="/stock-in" className={navClass}>
              <ArrowDownToLine className="h-4 w-4" /> Stock In
            </NavLink>
            <NavLink to="/stock-out" className={navClass}>
              <ArrowUpFromLine className="h-4 w-4" /> Stock Out
            </NavLink>

            {/* UPDATED NAV LINK FOR BRANDS */}
            <NavLink to="/brands" className={navClass}>
              <Tag className="h-4 w-4" /> Brands
            </NavLink>

            <NavLink to="/technicians" className={navClass}>
              <Users className="h-4 w-4" /> Technicians
            </NavLink>
            <NavLink to="/transactions" className={navClass}>
              <History className="h-4 w-4" /> Transactions
            </NavLink>

            {user.isAdmin && (
              <>
                <div className="my-4 border-t border-slate-200"></div>
                <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Admin Panel
                </div>
                <NavLink to="/users" className={navClass}>
                  <ShieldAlert className="h-4 w-4" /> Users
                </NavLink>
                <NavLink to="/settings" className={navClass}>
                  <Settings className="h-4 w-4" /> Settings
                </NavLink>
              </>
            )}
          </nav>

          <div className="mt-auto pt-6 shrink-0">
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
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* RIGHT SIDE (Header + Main Content) */}
      <div className="flex flex-1 flex-col min-h-0 min-w-0 overflow-hidden relative">
        {/* TOP BAR */}
        <header className="flex h-16 shrink-0 items-center gap-4 border-b border-slate-200 bg-white px-6 shadow-sm z-10">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            {isSidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
          <div className="flex-1"></div>
        </header>

        {/* MAIN SCROLLABLE AREA */}
        <main className="flex-1 overflow-y-auto min-h-0 p-8 lg:p-12">
          <div className="mx-auto max-w-6xl pb-24">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/consumables" element={<ConsumablesPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/stock-in" element={<StockInOutPage type="in" />} />
              <Route
                path="/stock-out"
                element={<StockInOutPage type="out" />}
              />

              {/* UPDATED ROUTE FOR BRANDS */}
              <Route path="/brands" element={<BrandsPage />} />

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
