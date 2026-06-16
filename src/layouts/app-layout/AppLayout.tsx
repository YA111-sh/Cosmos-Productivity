import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { List, UserCircle } from "@phosphor-icons/react";
import ThemeSwitcher from "@/themes/theme-switcher/ThemeSwitcher";
import DashboardIcon from "@/assets/icons/DashboardIcon";
import TodoIcon from "@/assets/icons/TodoIcon";
import OrbitLogo from "@/assets/icons/OrbitLogo";
import "./AppLayout.css";

/* ── Navigation link config ──────────────────────────────────── */
interface NavItem {
  label: string;
  to: string;
  Svg: React.ComponentType<{ active: boolean }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", to: "/", Svg: DashboardIcon },
  { label: "Todo", to: "/todo", Svg: TodoIcon },
];

/* ── Page title map (derived from pathname) ──────────────────── */
function usePageTitle(): string {
  const { pathname } = useLocation();
  if (pathname === "/") return "Dashboard";
  if (pathname === "/todo") return "Todo";
  return "Cosmos";
}

/* ── Sidebar widths ──────────────────────────────────────────── */
const SIDEBAR_OPEN = 200;
const SIDEBAR_CLOSED = 60;

/* ================================================================
   AppLayout
   ================================================================ */
export default function AppLayout() {
  const [open, setOpen] = useState(true);
  const pageTitle = usePageTitle();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-primary text-text-primary">
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <motion.aside
        animate={{ width: open ? SIDEBAR_OPEN : SIDEBAR_CLOSED }}
        transition={{ type: "spring", stiffness: 280, damping: 30 }}
        style={{
          backgroundColor: "var(--sidebar-bg)",
          borderRight: "1px solid var(--border)",
        }}
        className="flex flex-col shrink-0 overflow-hidden z-20"
      >
        {/* Logo row */}
        <div
          className="flex items-center h-16 px-4 shrink-0"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <OrbitLogo size={28} />
          <AnimatePresence>
            {open && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.18 }}
                className="ml-2.5 text-lg font-semibold tracking-tight text-text-primary select-none whitespace-nowrap"
              >
                Cosmos
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav links – 2-column grid of square cards */}
        <nav className="flex-1 overflow-y-auto p-3">
          <div
            className={
              open
                ? "grid grid-cols-2 gap-2"
                : "flex flex-col items-center gap-2"
            }
          >
            {NAV_ITEMS.map(({ label, to, Svg }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  [
                    "flex flex-col items-center justify-center rounded-xl",
                    "transition-colors duration-150 select-none",
                    open ? "gap-2 py-4 px-2" : "p-3",
                    isActive
                      ? "hover:bg-bg-secondary"
                      : "hover:bg-bg-secondary",
                  ].join(" ")
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Square icon card */}
                    <div
                      className={[
                        "flex items-center justify-center rounded-xl transition-all duration-150",
                        open ? "w-11 h-11" : "w-9 h-9",
                        isActive
                          ? "bg-bg-secondary text-text-secondary"
                          : "bg-bg-secondary text-text-secondary",
                      ].join(" ")}
                      style={
                        isActive
                          ? {
                              background:
                                "linear-gradient(135deg, rgba(14,165,233,0.15) 0%, rgba(56,189,248,0.08) 100%)",
                              border: "1.5px solid rgba(56,189,248,0.55)",
                              boxShadow:
                                "0 0 10px rgba(14,165,233,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
                            }
                          : {}
                      }
                    >
                      <Svg active={isActive} />
                    </div>

                    {/* Label shown only when sidebar is open */}
                    {open && (
                      <span
                        className={[
                          "text-xs font-medium whitespace-nowrap",
                          isActive ? "text-accent" : "text-text-secondary",
                        ].join(" ")}
                      >
                        {label}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Theme switcher footer */}
        <div
          className="px-4 py-4 shrink-0 overflow-hidden"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <AnimatePresence>
            {open ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <ThemeSwitcher />
              </motion.div>
            ) : (
              /* Collapsed: show only first swatch dot as affordance */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center"
              >
                <div
                  className="w-4 h-4 rounded-full opacity-60"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>

      {/* ── Main area ───────────────────────────────────────── */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top Navbar */}
        <header
          className="flex items-center justify-between h-16 px-6 shrink-0"
          style={{
            borderBottom: "1px solid var(--border)",
            backgroundColor: "var(--bg-secondary)",
          }}
        >
          {/* Left: toggle + page title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
              className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-primary transition-colors"
            >
              <List size={22} weight="bold" />
            </button>
            <h1 className="text-base font-semibold text-text-primary">
              {pageTitle}
            </h1>
          </div>

          {/* Right: avatar placeholder */}
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent)", opacity: 0.85 }}
            aria-label="User account"
          >
            <UserCircle size={20} weight="fill" className="text-white" />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-bg-primary">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
