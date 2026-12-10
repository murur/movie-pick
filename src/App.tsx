import { useEffect, useState } from "react";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import type { Genre, LoadStatus, Movie, ViewMode } from "./types";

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

  // 선택한 영화를 찾지 못하면 목록을 보여 줍니다.
  const selectedMovie = movies.find((movie) => movie.id === selectedId);
  const viewMode: ViewMode = selectedMovie ? "detail" : "list";

  // 한글·영어 제목과 장르 조건에 모두 맞는 영화만 남깁니다.
  const searchTerm = keyword.trim().toLowerCase();
  const visibleMovies = movies.filter((movie) => {
    const matchesKeyword = movie.title.toLowerCase().includes(searchTerm)
      || movie.englishTitle.toLowerCase().includes(searchTerm);
    const matchesGenre = genre === "전체" || movie.genre === genre;
    return matchesKeyword && matchesGenre;
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header />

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
              {/* 목록으로 돌아갈 때 검색어와 장르 상태는 그대로 사용합니다. */}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-lg bg-gray-800 px-4 py-2 font-bold hover:bg-gray-700"
              >
                ← 목록으로
              </button>
              <MovieInfo movie={selectedMovie} />
              <Synopsis synopsis={selectedMovie.synopsis} />
              <CastList cast={selectedMovie.cast} />
              <ReviewList reviews={selectedMovie.reviews} />
              <RecommendedMovies movies={movies.filter((movie) => movie.id !== selectedMovie.id)} />
            </div>
          ) : (
            <section className="space-y-5">
              <h2 className="text-2xl font-bold">전체 영화</h2>
              <SearchBar keyword={keyword} onKeywordChange={setKeyword} />
              <GenreFilter movies={movies} genre={genre} onGenreChange={setGenre} />
              <MovieList movies={visibleMovies} onSelect={openMovie} />
            </section>
          )
        )}
      </main>
    </div>
  );
}
