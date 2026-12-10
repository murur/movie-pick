import type { Movie } from "../types";
import {
  formatRuntime,
  getAverageRating,
  getRatingClass,
} from "../utils/movie";
import MoviePoster from "./MoviePoster";

type MovieInfoProps = {
  movie: Movie;
};

// 전달받은 영화의 포스터와 기본 정보를 보여 줍니다.
export default function MovieInfo({ movie }: MovieInfoProps) {
  return (
    <section className="grid gap-8 rounded-xl bg-gray-900 p-6 md:grid-cols-3">
      {/* 영화 포스터 */}
      <div className="self-start overflow-hidden rounded-lg">
        <MoviePoster poster={movie.poster} title={movie.title} />
      </div>

      {/* 영화 정보 */}
      <div className="md:col-span-2">
        <div className="mb-4 flex flex-wrap gap-2">
          <span
            className={`rounded px-3 py-1 text-sm ${
              movie.status === "상영중" ? "bg-green-700" : "bg-gray-700"
            }`}
          >
            {movie.status}
          </span>

          <span
            className={`rounded px-3 py-1 text-sm ${getRatingClass(movie.ageRating)}`}
          >
            {movie.ageRating}
          </span>
        </div>

        <h2 className="text-4xl font-bold md:text-5xl">{movie.title}</h2>

        <p className="mt-2 text-lg text-gray-400">{movie.englishTitle}</p>

        {/* 리뷰가 없을 때는 0점 대신 빈 상태를 표시합니다. */}
        {movie.reviews.length > 0 ? (
          <p className="mt-6 text-2xl font-bold text-yellow-400">
            ★ {getAverageRating(movie.reviews).toFixed(1)} / 5
          </p>
        ) : (
          <p className="mt-6 text-gray-400">리뷰 없음</p>
        )}

        <div className="mt-6 space-y-3 text-gray-300">
          <p>장르 : {movie.genre}</p>
          <p>개봉 연도 : {movie.year}</p>
          <p>상영 시간 : {formatRuntime(movie.runtime)}</p>
          <p>감독 : {movie.director}</p>
        </div>

        {movie.id === 1 && (
          <p className="mt-6 leading-relaxed text-gray-400">
            시간의 끝에서 인류의 미래를 마주하다.
          </p>
        )}
      </div>
    </section>
  );
}
