import type { Review, AgeRating } from "../types";

// STEP 1. 상영 시간 변환 함수
export function formatRuntime(runtime: number): string {
  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  return `${hours}시간 ${minutes}분`;
}

// STEP 2. 평균 평점 계산 함수
export function getAverageRating(reviews: Review[]): number {
  let total = 0;

  if (reviews.length === 0) {
    return 0;
  }

  for (let i = 0; i < reviews.length; i++) {
    total += reviews[i].rating;
  }

  return total / reviews.length;
}

// STEP 3. 관람 등급 배지 스타일 함수
export function getRatingClass(rating: AgeRating): string {
  if (rating === "전체관람가") {
    return "bg-green-600";
  } else if (rating === "12세") {
    return "bg-yellow-500";
  } else if (rating === "15세") {
    return "bg-orange-500";
  } else {
    return "bg-red-600";
  }
}
