import { movies } from "../data/movies";

export default function CastList() {
  const cast = movies[0].cast;

  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">출연진</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* 출연진 1 */}
        <div className="rounded-lg bg-gray-800 p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-700 text-xl">
            01
          </div>

          <h3 className="text-lg font-bold">{cast[0].name}</h3>

          <p className="mt-2 text-gray-400">{cast[0].role}</p>
        </div>

        {/* 출연진 2 */}
        <div className="rounded-lg bg-gray-800 p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-700 text-xl">
            02
          </div>

          <h3 className="text-lg font-bold">{cast[1].name}</h3>

          <p className="mt-2 text-gray-400">{cast[1].role}</p>
        </div>

        {/* 출연진 3 */}
        <div className="rounded-lg bg-gray-800 p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-700 text-xl">
            03
          </div>

          <h3 className="text-lg font-bold">{cast[2].name}</h3>

          <p className="mt-2 text-gray-400">{cast[2].role}</p>
        </div>
      </div>
    </section>
  );
}
