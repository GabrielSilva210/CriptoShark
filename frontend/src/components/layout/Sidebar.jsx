import CoinSidebar from "./CoinSidebar";
import SearchBar from "./SearchBar";
import {
  HomeIcon,
  DatabaseIcon,
  StarIcon,
  ScaleIcon,
  InfoIcon,
  SharkFinIcon,
  ArrowRightIcon,
} from "../ui/icons";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: HomeIcon },
  { id: "criptomoedas", label: "Criptomoedas", icon: DatabaseIcon },
  { id: "favoritos", label: "Favoritos", icon: StarIcon },
  { id: "comparar", label: "Comparar", icon: ScaleIcon }
];

export default function Sidebar({
  onCloseMenu,
  coins,
  selectedCoinId,
  onSelectCoin,
  onGoHome,
  onNavigate,
  currentView,
  onSearch,
  searching,
}) {
  const coinMode = selectedCoinId !== null;

  return (
    <aside className="flex h-screen w-80 max-lg:h-dvh max-lg:w-full max-lg:overflow-y-auto flex-shrink-0 flex-col border-r border-white/[0.06] bg-(--app-panel) px-4 py-6 text-slate-300">
      <button id="mobile-menu-close" type="button" onClick={onCloseMenu} aria-label="Fechar menu" className="mb-3 self-end rounded-lg border border-white/10 p-3 lg:hidden">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
      <button
        type="button"
        onClick={onGoHome}
        className="mb-6 flex cursor-pointer items-center gap-2 px-2 text-left"
      >
        <SharkFinIcon className="h-8 w-8 text-blue-500" />
        <span className="text-xl font-bold text-white">
          Cripto<span className="text-blue-400">Shark</span>
        </span>
      </button>

      {coinMode ? (
        <>
          <div className="mb-4">
            <SearchBar
              onSearch={onSearch}
              disabled={searching}
              placeholder="Buscar criptomoedas..."
            />
          </div>

          <CoinSidebar
            coins={coins}
            selectedId={selectedCoinId}
            onSelect={onSelectCoin}
          />
        </>
      ) : (
        <>
          <nav className="flex flex-col gap-1">
            {menuItems.map(({ id, label, icon: Icon }) => {
              const isActive = currentView === id;
              return (
                <button
                  key={id}
                  onClick={() => onNavigate(id)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${isActive
                      ? "bg-blue-500/10 text-white border-l-4 border-blue-500"
                      : "text-slate-400 hover:bg-white/5 hover:text-white border-l-4 border-transparent"
                    }`}
                >
                  <Icon
                    className={`h-5 w-5 ${isActive ? "text-blue-400" : ""}`}
                  />
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 text-center">
            <SharkFinIcon className="mx-auto mb-2 h-8 w-8 text-blue-500" />
            <p className="mb-3 text-sm text-slate-300">
              Acompanhe o mercado em tempo real.
            </p>
            <button className="flex w-full items-center justify-center gap-1 rounded-lg bg-blue-500/15 px-3 py-2 text-sm font-medium text-blue-400 hover:bg-blue-500/25">
              Sobre o CriptoShark <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
