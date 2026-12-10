import type { Movie } from "../types";
import { formatRuntime, getAverageRating } from "../utils/movie";
import MoviePoster from "./MoviePoster";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
};

// 영화 한 편의 포스터와 상영 정보, 리뷰 평점을 표시합니다.
export default function MovieCard({ movie, onSelect }: MovieCardProps) {
  const ratingText = movie.reviews.length > 0
    ? `★ ${getAverageRating(movie.reviews).toFixed(1)} / 10`
    : "리뷰 없음";

  return (
    <article className="relative overflow-hidden rounded-xl bg-gray-900 hover:bg-gray-800">
      <MoviePoster poster={movie.poster} title={movie.title} />

      <div className="space-y-2 p-4">
        <h3 className="text-lg font-bold">{movie.title}</h3>
        <p className="text-sm text-gray-400">{movie.englishTitle}</p>
        <p className="text-sm text-gray-400">
          {movie.genre} · {formatRuntime(movie.runtime)}
        </p>
        <p className={movie.reviews.length > 0 ? "text-yellow-400" : "text-gray-400"}>
          {ratingText}
        </p>
      </div>
      {/* 카드 전체를 눌러 상세를 열 수 있게 합니다. */}
      <button
        type="button"
        aria-label={`${movie.title} 상세 보기`}
        onClick={() => onSelect(movie.id)}
        className="absolute inset-0 cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      />
    </article>
  );
}
