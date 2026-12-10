import { useState } from "react";

type MoviePosterProps = {
  poster: string;
  title: string;
};

// 기존 포스터 경로를 사용하고, 파일을 읽지 못하면 대체 화면을 보여 줍니다.
export default function MoviePoster({ poster, title }: MoviePosterProps) {
  const [failedPoster, setFailedPoster] = useState("");

  return failedPoster === poster || poster === "" ? (
    <div className="flex aspect-[2/3] w-full items-center justify-center bg-linear-to-br from-gray-800 to-red-950 px-4 text-center text-sm text-gray-300">
      포스터 없음
    </div>
  ) : (
    <img
      src={poster}
      alt={title}
      onError={() => setFailedPoster(poster)}
      className="aspect-[2/3] w-full object-cover"
    />
  );
}
