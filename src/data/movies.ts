import type { Movie } from "../types";

export const movies: Movie[] = [
  // STEP 1. 메인 영화
  {
    id: 1,
    title: "시간의 경계",
    englishTitle: "Beyond Time",
    genre: "SF",
    ageRating: "12세",
    status: "상영중",
    year: 2026,
    runtime: 148,
    director: "김태윤",
    poster: "/images/main.jpg",
    synopsis:
      "시간을 연구하던 과학자 한도윤은 우연히 미래로 이동할 수 있는 장치를 발견한다. 그러나 미래의 지구는 인류가 사라진 상태였다. 그는 인류의 미래를 바꾸기 위해 시간의 경계를 넘어 마지막 여행을 시작한다.",
    cast: [
      {
        name: "이준호",
        role: "한도윤 역",
      },
      {
        name: "김서연",
        role: "윤서아 역",
      },
      {
        name: "박민재",
        role: "강태현 역",
      },
    ],
    reviews: [
      {
        author: "영화좋아",
        rating: 9,
        comment: "시간 여행이라는 소재와 영상미가 인상적이었다.",
      },
      {
        author: "무비러버",
        rating: 10,
        comment: "스토리와 음악이 잘 어울리는 영화였다.",
      },
      {
        author: "칸트시네마",
        rating: 8,
        comment: "마지막 장면의 여운이 오래 남았다.",
      },
    ],
  },

  // STEP 2. 추천 영화 1
  {
    id: 2,
    title: "마지막 행성",
    englishTitle: "The Last Planet",
    genre: "SF",
    ageRating: "12세",
    status: "상영중",
    year: 2025,
    runtime: 132,
    director: "이현우",
    poster: "/images/movie2.jpg",
    synopsis: "인류가 새로운 행성을 찾아 떠나는 이야기.",
    cast: [],
    reviews: [],
  },

  // STEP 3. 추천 영화 2
  {
    id: 3,
    title: "고요한 도시",
    englishTitle: "Silent City",
    genre: "스릴러",
    ageRating: "15세",
    status: "상영종료",
    year: 2025,
    runtime: 120,
    director: "박정우",
    poster: "/images/movie3.jpg",
    synopsis: "모든 사람이 사라진 도시의 비밀을 찾는 이야기.",
    cast: [],
    reviews: [],
  },

  // STEP 4. 추천 영화 3
  {
    id: 4,
    title: "새벽의 기억",
    englishTitle: "Memory of Dawn",
    genre: "드라마",
    ageRating: "전체관람가",
    status: "상영예정",
    year: 2027,
    runtime: 115,
    director: "최민수",
    poster: "/images/movie4.jpg",
    synopsis: "잊었던 기억을 찾아가는 한 사람의 이야기.",
    cast: [],
    reviews: [],
  },
];
