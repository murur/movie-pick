import { movies } from "../data/movies";
import { getAverageRating } from "../utils/movie";

export default function ReviewList() {
  const reviews = movies[0].reviews;

  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">관람객 리뷰</h2>

        <p className="text-xl font-bold text-yellow-400">
          ★ {getAverageRating(reviews).toFixed(1)}
        </p>
      </div>

      <div className="space-y-4">
        {/* 리뷰 1 */}
        <div className="rounded-lg bg-gray-800 p-4">
          <div className="flex justify-between">
            <h3 className="font-bold">{reviews[0].author}</h3>

            <span className="text-yellow-400">★ {reviews[0].rating}</span>
          </div>

          <p className="mt-3 text-gray-300">{reviews[0].comment}</p>
        </div>

        {/* 리뷰 2 */}
        <div className="rounded-lg bg-gray-800 p-4">
          <div className="flex justify-between">
            <h3 className="font-bold">{reviews[1].author}</h3>

            <span className="text-yellow-400">★ {reviews[1].rating}</span>
          </div>

          <p className="mt-3 text-gray-300">{reviews[1].comment}</p>
        </div>

        {/* 리뷰 3 */}
        <div className="rounded-lg bg-gray-800 p-4">
          <div className="flex justify-between">
            <h3 className="font-bold">{reviews[2].author}</h3>

            <span className="text-yellow-400">★ {reviews[2].rating}</span>
          </div>

          <p className="mt-3 text-gray-300">{reviews[2].comment}</p>
        </div>
      </div>
    </section>
  );
}
