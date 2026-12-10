// 타입 Type

// 유니온 타입 3개
export type Genre = "SF" | "공포" | "코미디" | "스릴러" | "드라마";
export type AgeRating = "전체관람가" | "12세" | "15세" | "18세";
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

// 서버에서 영화 데이터를 불러오는 상태를 나타냅니다.
export type LoadStatus = "loading" | "success" | "error";

// 지금 보여 주는 화면을 목록과 상세로 구분합니다.
export type ViewMode = "list" | "detail";

// 리뷰 폼에서 사용자가 직접 입력하는 값입니다.
export type ReviewInput = {
  author: string;
  rating: number;
  comment: string;
};
