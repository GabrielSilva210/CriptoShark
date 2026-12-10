import SearchBar from "./SearchBar";
import { SunIcon, MoonIcon } from "./icons";

export default function Header({ onSearch, disabled, user, onLogout, theme, onToggleTheme }) {
  const isLight = theme === "light";
  return (
    <header className="flex h-16 flex-shrink-0 items-center gap-4 border-b border-white/[0.06] bg-(--app-panel) px-8">
      <div className="w-full max-w-xl">
        <SearchBar onSearch={onSearch} disabled={disabled} />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isLight ? "Ativar modo escuro" : "Ativar modo claro"}
          title={isLight ? "Modo escuro" : "Modo claro"}
          className="cursor-pointer rounded-lg border border-white/10 p-2 text-slate-300 transition-colors hover:border-blue-500 hover:text-white"
        >
          {isLight ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}
        </button>
        {user && (
          <span className="hidden text-sm text-slate-400 sm:inline">
            {user.name || user.email}
          </span>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="cursor-pointer rounded-lg border border-white/10 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-blue-500 hover:text-white"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
