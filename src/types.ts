// 타입 Type

// 유니온 타입 3개
export type Genre = "SF" | "공포" | "코미디";
export type AgeRating = "12세" | "15세" | "18세";
export type ShowStatus = "상영중" | "상영예정" | "상영종료";

// 출연진 정보 타입

export type CastMember = {
  name: string;
  role: string;
};

// 관람객 리뷰 타입

export type Review = {
  author: string;
  rating: number;
  comment: string;
};

// 영화 정보 타입

export type Movie = {
  id: number;
  title: string;
  englishTitle: string;
  genre: Genre;
  ageRating: AgeRating;
  status: ShowStatus;
  year: number;
  runtime: number;
  director: string;
  poster: string;
  synopsis: string;
  cast: CastMember[];
  reviews: Review[];
};
