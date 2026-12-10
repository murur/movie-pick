import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  favoriteIds: number[];
  onSelect: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  emptyMessage: string;
};

// 화면 크기에 따라 영화 카드의 열 수를 바꿉니다.
export default function MovieList({
  movies,
  favoriteIds,
  onSelect,
  onToggleFavorite,
  emptyMessage,
}: MovieListProps) {
  if (movies.length === 0) {
    return <p className="rounded-xl bg-gray-900 p-6 text-gray-300">{emptyMessage}</p>;
  }

  return (
    <div role="group" aria-label="영화 목록" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {/* 영화 ID를 key로 사용하고 각 영화의 찜 여부를 카드에 전달합니다. */}
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={favoriteIds.includes(movie.id)}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
