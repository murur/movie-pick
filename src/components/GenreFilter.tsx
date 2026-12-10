import type { Genre, Movie } from "../types";

type GenreFilterProps = {
  movies: Movie[];
  genre: Genre | "전체";
  onGenreChange: (genre: Genre | "전체") => void;
};

// 전체 영화의 장르를 중복 없이 모아 선택 버튼을 만듭니다.
export default function GenreFilter({ movies, genre, onGenreChange }: GenreFilterProps) {
  let genres: (Genre | "전체")[] = ["전체"];

  for (const movie of movies) {
    if (!genres.find((item) => item === movie.genre)) {
      genres = [...genres, movie.genre];
    }
  }

  return (
    <div role="group" aria-label="장르 필터" className="flex flex-wrap gap-2">
      {/* 선택한 장르 버튼은 색을 다르게 표시합니다. */}
      {genres.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={genre === item}
          onClick={() => onGenreChange(item)}
          className={`rounded-lg px-4 py-2 text-sm font-bold ${
            genre === item ? "bg-red-700 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
