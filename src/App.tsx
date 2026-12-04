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
import { ToolsPage } from "./pages/ToolsPage"; // <-- Imported Tools Page
import { useState } from "react";
import { TechniciansPage } from "./pages/TechniciansPage";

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
        className="w-full max-w-sm rounded-lg border bg-white p-6 shadow-sm"
      >
        <h1 className="mb-6 text-2xl font-bold text-slate-900">WIMS Login</h1>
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
          <Button type="submit" className="w-full">
            Sign In
          </Button>
        </div>
      </form>
    </div>
  );
}

function AppLayout({ user, onLogout }: { user: any; onLogout: () => void }) {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-md px-3 py-2 font-medium transition-colors ${
      isActive
        ? "bg-brand-50 text-brand-700"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-64 border-r bg-white p-4 flex flex-col">
        <h2 className="mb-6 text-xl font-bold text-slate-900">WIMS</h2>
        <nav className="space-y-2 flex-1">
          <NavLink to="/" className={navClass}>
            Dashboard
          </NavLink>
          <NavLink to="/consumables" className={navClass}>
            Consumables
          </NavLink>
          <NavLink to="/tools" className={navClass}>
            Tools
          </NavLink>
          <NavLink to="/technicians" className={navClass}>
            Technicians
          </NavLink>
        </nav>
        <div className="mt-auto">
          <p className="text-sm text-slate-500 mb-2">
            Logged in as {user.displayName}
          </p>
          <Button variant="secondary" onClick={onLogout} className="w-full">
            Logout
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/consumables" element={<ConsumablesPage />} />
          <Route path="/tools" element={<ToolsPage />} />{" "}
          {/* <-- Added Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/technicians" element={<TechniciansPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  const { user, isLoading, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">Loading...</p>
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
