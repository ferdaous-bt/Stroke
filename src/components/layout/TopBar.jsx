import { useState } from "react";
import {
  Brain,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  BarChart3,
} from "lucide-react";
import { fmtDateTime } from "../../utils/helpers";

export default function TopBar({ user, onLogout, route, go }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="border-b-2 border-black grain no-print"
      style={{ background: "#f4f1ea" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        <button
          onClick={() => go("dashboard")}
          className="flex items-center gap-3 hover-lift"
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "#1a2332" }}
          >
            <Brain size={18} color="#f4f1ea" strokeWidth={2} />
          </div>
          <div className="text-left">
            <div className="mono text-[9px] tracking-widest uppercase opacity-60">
              IST · CDSS
            </div>
            <div className="serif text-lg font-medium leading-none">
              NEURO<span className="italic">predict</span>
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          <NavBtn
            active={route.name === "dashboard"}
            onClick={() => go("dashboard")}
            icon={<LayoutDashboard size={14} />}
          >
            Patients
          </NavBtn>
          <NavBtn
            active={route.name === "metrics"}
            onClick={() => go("metrics")}
            icon={<BarChart3 size={14} />}
          >
            Modèle ML
          </NavBtn>
        </nav>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-3 px-3 py-2 hover-lift"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center border-2 border-black"
              style={{ background: "#f4f1ea" }}
            >
              <span className="mono text-xs font-bold">
                {user.name
                  .split(" ")
                  .map((w) => w[0])
                  .slice(0, 2)
                  .join("")}
              </span>
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-medium leading-tight">
                {user.name}
              </div>
              <div className="mono text-[9px] opacity-60 uppercase tracking-wider">
                {user.specialty}
              </div>
            </div>
            <ChevronDown size={12} />
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-64 border-2 border-black z-50 grain"
              style={{ background: "#f4f1ea" }}
            >
              <div className="p-4 border-b-2 border-black">
                <div className="text-sm font-semibold">{user.name}</div>
                <div className="text-xs opacity-70">{user.email}</div>
                <div className="mono text-[9px] mt-1 opacity-60 uppercase tracking-wider">
                  Connecté · {fmtDateTime(user.loggedAt)}
                </div>
              </div>
              <button
                onClick={onLogout}
                className="w-full px-4 py-3 text-left text-sm hover:bg-black hover:text-[#f4f1ea] transition flex items-center gap-2"
              >
                <LogOut size={14} /> Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function NavBtn({ active, onClick, children, icon }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 mono text-[11px] tracking-widest uppercase font-semibold flex items-center gap-2 transition ${
        active ? "" : "opacity-50 hover:opacity-100"
      }`}
      style={active ? { background: "#1a2332", color: "#f4f1ea" } : {}}
    >
      {icon}
      {children}
    </button>
  );
}
