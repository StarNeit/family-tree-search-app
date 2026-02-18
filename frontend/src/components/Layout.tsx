import { Link, Outlet, useLocation } from "react-router-dom";
import { APP_NAME } from "../constants";

export function Layout() {
  const location = useLocation();
  const isFamilyTree =
    location.pathname === "/" || location.pathname === "/family-tree";
  const isRootAscendant = location.pathname === "/root-ascendant";

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <header className="app-header border-b border-border shadow-card">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-ink">{APP_NAME}</h1>
          <nav className="flex gap-4">
            <Link
              to="/"
              className={`px-3 py-2 rounded-input text-sm font-medium ${
                isFamilyTree
                  ? "bg-primary text-white"
                  : "text-ink-secondary hover:bg-surface-muted"
              }`}
            >
              Family Tree
            </Link>
            <Link
              to="/root-ascendant"
              className={`px-3 py-2 rounded-input text-sm font-medium ${
                isRootAscendant
                  ? "bg-primary text-white"
                  : "text-ink-secondary hover:bg-surface-muted"
              }`}
            >
              Root Ascendant
            </Link>
          </nav>
        </div>
      </header>
      <main
        className={`flex-1 w-full mx-auto px-4 py-8 ${isFamilyTree ? "max-w-6xl" : "max-w-4xl"}`}
      >
        <Outlet />
      </main>
    </div>
  );
}
