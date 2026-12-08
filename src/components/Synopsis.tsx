import { movies } from "../data/movies";

export default function Synopsis() {
  const movie = movies[0];

  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <h2 className="mb-4 text-2xl font-bold">줄거리</h2>

      <p className="leading-8 text-gray-300">{movie.synopsis}</p>
    </section>
  );
}
