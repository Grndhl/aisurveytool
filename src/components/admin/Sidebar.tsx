import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, ClipboardList, LogOut, Sun, Moon, ClipboardCheck } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/surveys", label: "Surveys", icon: ClipboardList, end: false },
];

export function Sidebar({ theme, onToggleTheme }: { theme: "dark" | "light"; onToggleTheme: () => void }) {
  const { logout } = useAdmin();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <aside className="flex flex-col w-56 shrink-0 border-r border-white/8 bg-white/3 backdrop-blur min-h-screen py-6 px-4">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-2 mb-8">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-sky-500">
          <ClipboardCheck className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-xs text-white/30 leading-none">NNIT</p>
          <p className="text-sm font-semibold text-white leading-tight">Surveys</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all
               ${isActive
                 ? "bg-white/10 text-white font-medium"
                 : "text-white/40 hover:text-white/70 hover:bg-white/5"
               }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="flex flex-col gap-1 pt-4 border-t border-white/8">
        <button
          onClick={onToggleTheme}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/30 hover:text-white/60 hover:bg-white/5 transition-all"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
