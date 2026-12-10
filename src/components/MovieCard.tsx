import type { Movie } from "../types";
import { formatRuntime, getAverageRating } from "../utils/movie";
import MoviePoster from "./MoviePoster";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

// 영화 한 편의 포스터와 상영 정보, 리뷰 평점을 표시합니다.
export default function MovieCard({ movie, onSelect, isFavorite, onToggleFavorite }: MovieCardProps) {
  const ratingText = movie.reviews.length > 0
    ? `★ ${getAverageRating(movie.reviews).toFixed(1)} / 5`
    : "리뷰 없음";

  return (
    <article
      onClick={() => onSelect(movie.id)}
      className="relative overflow-hidden rounded-xl bg-gray-900 hover:bg-gray-800"
    >
      <MoviePoster poster={movie.poster} title={movie.title} />

      <div className="space-y-2 p-4">
        <h3 className="text-lg font-bold">{movie.title}</h3>
        <p className="text-sm text-gray-400">{movie.englishTitle}</p>
        <p className="text-sm text-gray-400">
          {movie.genre} · {formatRuntime(movie.runtime)}
        </p>
        <p className={movie.reviews.length > 0 ? "text-yellow-400" : "text-gray-400"}>
          {ratingText}
          {movie.reviews.length > 0 && (
            <span className="ml-2 text-sm text-gray-400">리뷰 {movie.reviews.length}개</span>
          )}
        </p>
      </div>
      {/* 상세 보기 버튼을 누르면 카드의 클릭 이벤트가 실행됩니다. */}
      <button
        type="button"
        aria-label={`${movie.title} 상세 보기`}
        className="absolute inset-0 cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      />

      <button
        type="button"
        aria-label={`${movie.title} ${isFavorite ? "찜 해제" : "찜하기"}`}
        aria-pressed={isFavorite}
        onClick={(event) => {
          // 찜 버튼의 클릭이 카드로 전달되어 상세가 열리는 일을 막습니다.
          event.stopPropagation();
          onToggleFavorite(movie.id);
        }}
        className="absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-gray-950 text-2xl text-red-300 hover:bg-gray-800"
      >
        <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
      </button>
    </article>
  );
}
