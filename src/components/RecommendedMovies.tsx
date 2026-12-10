import type { Movie } from "../types";

type RecommendedMoviesProps = {
  movies: Movie[];
};

// 선택한 영화 외에 추천할 영화들이 있을 때 목록을 보여 줍니다.
export default function RecommendedMovies({ movies }: RecommendedMoviesProps) {
  if (movies.length === 0) {
    return null;
  }

  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">추천 영화</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {/* 각 추천 영화의 포스터와 장르, 개봉 연도를 표시합니다. */}
        {movies.map((movie) => (
          <div key={movie.id} className="overflow-hidden rounded-lg bg-gray-800">
            <img
              src={movie.poster}
              alt={movie.title}
              className="aspect-[2/3] w-full object-cover"
            />

            <div className="p-4">
              <h3 className="text-xl font-bold">{movie.title}</h3>
              <p className="mt-2 text-gray-400">
                {movie.genre} · {movie.year}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
