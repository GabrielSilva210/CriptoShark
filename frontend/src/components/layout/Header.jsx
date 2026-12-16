import SearchBar from "./SearchBar";
import { SunIcon, MoonIcon } from "../ui/icons";

export default function Header({ onOpenMenu, menuOpen, onSearch, disabled, user, onLogout, theme, onToggleTheme }) {
  const isLight = theme === "light";
  return (
    <header className="flex h-16 flex-shrink-0 items-center gap-4 border-b border-white/[0.06] bg-(--app-panel) px-8 max-lg:h-auto max-lg:flex-wrap max-lg:gap-2 max-lg:px-3 max-lg:py-3">
      <button id="mobile-menu-trigger" type="button" onClick={onOpenMenu} aria-label="Abrir menu" aria-expanded={menuOpen} aria-controls="mobile-navigation" className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-slate-300 lg:hidden">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
      <div className="w-full max-w-xl max-lg:order-last max-lg:max-w-none">
        <SearchBar onSearch={onSearch} disabled={disabled} />
      </div>

      <div className="ml-auto flex items-center gap-4 max-lg:gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isLight ? "Ativar modo escuro" : "Ativar modo claro"}
          title={isLight ? "Modo escuro" : "Modo claro"}
          className="cursor-pointer rounded-lg border border-white/10 p-2 max-lg:min-h-11 max-lg:min-w-11 text-slate-300 transition-colors hover:border-blue-500 hover:text-white"
        >
          {isLight ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
        </button>
        {user && (
          <span className="hidden text-sm text-slate-400 sm:inline max-lg:max-w-[30vw] max-lg:truncate">
            {user.name || user.email}
          </span>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="cursor-pointer rounded-lg border border-white/10 px-3 py-1.5 max-lg:min-h-11 text-sm text-slate-300 transition-colors hover:border-blue-500 hover:text-white"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
