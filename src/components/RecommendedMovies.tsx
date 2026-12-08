import { movies } from "../data/movies";

export default function RecommendedMovies() {
  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">추천 영화</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {/* 추천 영화 1 */}
        <div className="overflow-hidden rounded-lg bg-gray-800">
          <img
            src={movies[1].poster}
            alt={movies[1].title}
            className="aspect-[2/3] w-full object-cover"
          />

          <div className="p-4">
            <h3 className="text-xl font-bold">{movies[1].title}</h3>

            <p className="mt-2 text-gray-400">
              {movies[1].genre} · {movies[1].year}
            </p>
          </div>
        </div>

        {/* 추천 영화 2 */}
        <div className="overflow-hidden rounded-lg bg-gray-800">
          <img
            src={movies[2].poster}
            alt={movies[2].title}
            className="aspect-[2/3] w-full object-cover"
          />

          <div className="p-4">
            <h3 className="text-xl font-bold">{movies[2].title}</h3>

            <p className="mt-2 text-gray-400">
              {movies[2].genre} · {movies[2].year}
            </p>
          </div>
        </div>

        {/* 추천 영화 3 */}
        <div className="overflow-hidden rounded-lg bg-gray-800">
          <img
            src={movies[3].poster}
            alt={movies[3].title}
            className="aspect-[2/3] w-full object-cover"
          />

          <div className="p-4">
            <h3 className="text-xl font-bold">{movies[3].title}</h3>

            <p className="mt-2 text-gray-400">
              {movies[3].genre} · {movies[3].year}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
