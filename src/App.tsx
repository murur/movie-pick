import { useEffect, useState } from "react";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import type { LoadStatus, Movie } from "./types";

export default function App() {
  // 서버에서 받은 영화와 불러오기 상태를 저장합니다.
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [retryCount, setRetryCount] = useState(0);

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

  const movie = movies[0];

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
          <div className="space-y-8">
            {movie ? (
              <>
                <MovieInfo movie={movie} />
                <Synopsis synopsis={movie.synopsis} />
                <CastList cast={movie.cast} />
                <ReviewList reviews={movie.reviews} />
                <RecommendedMovies movies={movies.filter((item) => item.id !== movie.id)} />
              </>
            ) : (
              <p>등록된 영화가 없습니다.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
