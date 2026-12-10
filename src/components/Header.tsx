type HeaderProps = {
  favoriteCount: number;
  showFavorites: boolean;
  onChangeTab: (showFavorites: boolean) => void;
};

// 전체 영화와 찜 탭을 전환하고, 현재 찜 개수를 표시합니다.
export default function Header({ favoriteCount, showFavorites, onChangeTab }: HeaderProps) {
  return (
    <header className="border-b border-gray-800 bg-gray-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <h1 className="text-2xl font-bold text-red-500">MOVIE PICK</h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="영화 목록 전환" className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={!showFavorites}
              onClick={() => onChangeTab(false)}
              className={`rounded-lg px-4 py-2 text-sm font-bold ${
                showFavorites ? "bg-gray-800 hover:bg-gray-700" : "bg-red-700"
              }`}
            >
              전체 영화
            </button>
            <button
              type="button"
              aria-pressed={showFavorites}
              onClick={() => onChangeTab(true)}
              className={`rounded-lg px-4 py-2 text-sm font-bold ${
                showFavorites ? "bg-red-700" : "bg-gray-800 hover:bg-gray-700"
              }`}
            >
              찜 ({favoriteCount})
            </button>
          </nav>

          <p className="text-sm text-gray-400">KANT CINEMA</p>
        </div>
      </div>
    </header>
  );
}
