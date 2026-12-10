import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
};

// 화면 크기에 따라 영화 카드의 열 수를 바꿉니다.
export default function MovieList({ movies }: MovieListProps) {
  if (movies.length === 0) {
    return <p className="rounded-xl bg-gray-900 p-6 text-gray-300">등록된 영화가 없습니다.</p>;
  }

  return (
    <div aria-label="영화 목록" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {/* 영화 ID를 key로 사용해서 카드마다 구분합니다. */}
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
