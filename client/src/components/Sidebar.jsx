import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="border-b border-line bg-rail p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="mb-5 flex items-center gap-3 md:mb-10">
        <div className="grid size-10 place-items-center rounded-xl bg-primary font-bold text-main">
          J
        </div>
        <div>
          <p className="font-semibold tracking-wide">Junto</p>
          <p className="text-xs text-muted">Community, together</p>
        </div>
      </div>

      <nav aria-label="Main navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-channels text-text"
                : "text-muted hover:bg-channels/70 hover:text-text"
            }`
          }
        >
          Dashboard
        </NavLink>
      </nav>
    </aside>
  );
}
