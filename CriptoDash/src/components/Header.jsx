import SearchBar from "./SearchBar";

export default function Header({ onSearch, disabled, user, onLogout }) {
  return (
    <header className="flex h-16 flex-shrink-0 items-center gap-4 bg-[#0b1623] px-8">
      <div className="w-full max-w-xl">
        <SearchBar onSearch={onSearch} disabled={disabled} />
      </div>

      <div className="ml-auto flex items-center gap-4">
        {user && (
          <span className="hidden text-sm text-slate-400 sm:inline">
            {user.name || user.email}
          </span>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="cursor-pointer rounded-lg border border-white/10 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-emerald-500 hover:text-white"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
