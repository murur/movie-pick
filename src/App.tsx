import { useEffect, useState } from "react";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import ReviewForm from "./components/ReviewForm";
import RecommendedMovies from "./components/RecommendedMovies";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import type { Genre, LoadStatus, Movie, ReviewInput, ViewMode } from "./types";

// 브라우저에 찜한 영화의 ID를 저장할 때 사용하는 이름입니다.
const favoritesKey = "movie-pick-favorites";

export default function App() {
  // 서버에서 받은 영화와 불러오기 상태를 저장합니다.
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [retryCount, setRetryCount] = useState(0);

  // 검색어와 선택한 장르를 App에서 관리합니다.
  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");

  // 선택한 영화의 ID를 저장합니다. null은 목록 화면을 뜻합니다.
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // 처음 실행할 때 브라우저에 저장된 찜 목록을 읽습니다.
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(favoritesKey);
      if (saved === null) {
        return [];
      }

      const savedIds: number[] = JSON.parse(saved);
      if (!Array.isArray(savedIds)) {
        return [];
      }

      return savedIds.filter((id, index) => typeof id === "number" && savedIds.indexOf(id) === index);
    } catch {
      return [];
    }
  });
  const [showFavorites, setShowFavorites] = useState(false);

  // 처음 화면을 열거나 다시 시도할 때 영화 데이터를 불러옵니다.
  useEffect(() => {
    let ignoreResult = false;

    async function loadMovies() {
      let loadedMovies: Movie[] | null = null;

      try {
        const response = await fetch("/api/movies.json");
        if (!response.ok) {
          throw new Error("영화 데이터를 받지 못했습니다.");
        }

        const data: Movie[] = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("영화 데이터가 배열 형식이 아닙니다.");
        }
        loadedMovies = data;
      } catch {
        loadedMovies = null;
      } finally {
        // 이미 끝난 요청은 현재 화면의 상태를 바꾸지 않습니다.
        if (!ignoreResult) {
          setMovies(loadedMovies ?? []);
          setLoadStatus(loadedMovies === null ? "error" : "success");
        }
      }
    }

    loadMovies();

    return () => {
      ignoreResult = true;
    };
  }, [retryCount]);

  // 찜 목록이 바뀔 때마다 저장하여 새로고침한 뒤에도 유지합니다.
  useEffect(() => {
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(favoriteIds));
    } catch {
      // 저장이 차단된 브라우저에서는 현재 화면의 찜 목록을 사용합니다.
    }
  }, [favoriteIds]);

  // 상태를 다시 로딩으로 바꾸고 불러오기를 실행합니다.
  function retryLoading() {
    setLoadStatus("loading");
    setRetryCount(retryCount + 1);
  }

  // 카드를 누르면 선택한 영화의 상세 화면을 위에서부터 보여 줍니다.
  function openMovie(id: number) {
    setSelectedId(id);
    window.scrollTo(0, 0);
  }

  // 이미 찜한 ID는 제거하고, 처음 찜한 ID는 뒤에 추가합니다.
  function toggleFavorite(id: number) {
    setFavoriteIds((previousIds) => {
      if (previousIds.includes(id)) {
        return previousIds.filter((favoriteId) => favoriteId !== id);
      }
      return [...previousIds, id];
    });
  }

  // 탭을 누르면 상세 화면을 닫고 해당 목록을 보여 줍니다.
  function changeTab(nextShowFavorites: boolean) {
    setShowFavorites(nextShowFavorites);
    setSelectedId(null);
    window.scrollTo(0, 0);
  }

  // 선택한 영화에만 리뷰를 추가해 상세와 목록의 평점을 함께 갱신합니다.
  function addReview(id: number, review: ReviewInput) {
    setMovies((previousMovies) =>
      previousMovies.map((movie) => (
        movie.id === id ? { ...movie, reviews: [...movie.reviews, review] } : movie
      )),
    );
  }

  // 선택한 영화를 찾지 못하면 목록을 보여 줍니다.
  const selectedMovie = movies.find((movie) => movie.id === selectedId);
  const viewMode: ViewMode = selectedMovie ? "detail" : "list";
  const isSelectedFavorite = selectedMovie ? favoriteIds.includes(selectedMovie.id) : false;

  // 찜 탭에는 찜한 영화만, 전체 탭에는 검색어와 장르에 맞는 영화를 보여 줍니다.
  const searchTerm = keyword.trim().toLowerCase();
  const visibleMovies = movies.filter((movie) => {
    if (showFavorites) {
      return favoriteIds.includes(movie.id);
    }

    const matchesKeyword = movie.title.toLowerCase().includes(searchTerm)
      || movie.englishTitle.toLowerCase().includes(searchTerm);
    const matchesGenre = genre === "전체" || movie.genre === genre;
    return matchesKeyword && matchesGenre;
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header
        favoriteCount={favoriteIds.length}
        showFavorites={showFavorites}
        onChangeTab={changeTab}
      />

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        {/* 불러오기 결과에 따라 로딩, 오류, 성공 화면을 보여 줍니다. */}
        {loadStatus === "loading" && (
          <p role="status" className="rounded-xl bg-gray-900 p-6">
            영화를 불러오는 중...
          </p>
        )}

        {loadStatus === "error" && (
          <section className="space-y-4 rounded-xl bg-gray-900 p-6">
            <p role="alert">영화를 불러오지 못했습니다.</p>
            <button
              type="button"
              onClick={retryLoading}
              className="rounded-lg bg-red-700 px-4 py-2 font-bold hover:bg-red-600"
            >
              다시 시도
            </button>
          </section>
        )}

        {loadStatus === "success" && (
          viewMode === "detail" && selectedMovie ? (
            <div className="space-y-8">
              <div className="flex flex-wrap gap-3">
                {/* 목록으로 돌아갈 때 검색어와 장르 상태는 그대로 사용합니다. */}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-lg bg-gray-800 px-4 py-2 font-bold hover:bg-gray-700"
                >
                  ← 목록으로
                </button>
                {/* 카드와 상세 화면에서 같은 찜 상태를 사용합니다. */}
                <button
                  type="button"
                  aria-pressed={isSelectedFavorite}
                  onClick={() => toggleFavorite(selectedMovie.id)}
                  className="rounded-lg bg-gray-800 px-4 py-2 font-bold text-red-300 hover:bg-gray-700"
                >
                  <span aria-hidden="true">{isSelectedFavorite ? "♥" : "♡"}</span>{" "}
                  {isSelectedFavorite ? "찜 해제" : "찜하기"}
                </button>
              </div>
              <MovieInfo movie={selectedMovie} />
              <Synopsis synopsis={selectedMovie.synopsis} />
              <CastList cast={selectedMovie.cast} />
              <ReviewForm onAddReview={(review) => addReview(selectedMovie.id, review)} />
              <ReviewList reviews={selectedMovie.reviews} />
              <RecommendedMovies movies={movies.filter((movie) => movie.id !== selectedMovie.id)} />
            </div>
          ) : (
            <section className="space-y-5">
              <h2 className="text-2xl font-bold">{showFavorites ? "찜한 영화" : "전체 영화"}</h2>
              {!showFavorites && (
                <div className="space-y-4">
                  <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
                  <GenreFilter movies={movies} genre={genre} onGenreChange={setGenre} />
                </div>
              )}
              <MovieList
                movies={visibleMovies}
                favoriteIds={favoriteIds}
                onSelect={openMovie}
                onToggleFavorite={toggleFavorite}
                emptyMessage={showFavorites ? "찜한 영화가 없습니다." : "검색 결과가 없습니다."}
              />
            </section>
          )
        )}
      </main>
    </div>
  );
}
