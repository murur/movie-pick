import type { Review } from "../types";
import { getAverageRating } from "../utils/movie";

type ReviewListProps = {
  reviews: Review[];
};

// 전달받은 리뷰의 평균 평점과 작성 내용을 보여 줍니다.
export default function ReviewList({ reviews }: ReviewListProps) {
  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-bold">
          관람객 리뷰 <span className="text-base text-gray-400">{reviews.length}개</span>
        </h2>

        {reviews.length > 0 && (
          <p className="text-xl font-bold text-yellow-400">
            ★ {getAverageRating(reviews).toFixed(1)} / 5
          </p>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className="text-gray-400">등록된 리뷰가 없습니다.</p>
      ) : (
        <div className="space-y-4">
          {/* 각 리뷰의 닉네임, 별점, 내용을 표시합니다. */}
          {reviews.map((review, index) => (
            <div key={`${review.author}-${index}`} className="rounded-lg bg-gray-800 p-4">
              <div className="flex justify-between gap-2">
                <h3 className="min-w-0 font-bold wrap-anywhere">{review.author}</h3>
                <span className="shrink-0 text-yellow-400">★ {review.rating} / 5</span>
              </div>

              <p className="mt-3 wrap-anywhere whitespace-pre-wrap text-gray-300">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
