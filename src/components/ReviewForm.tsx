import { useState } from "react";
import type { FormEvent } from "react";
import type { ReviewInput } from "../types";

type ReviewFormProps = {
  onAddReview: (review: ReviewInput) => void;
};

// 처음 폼을 열거나 등록을 마쳤을 때 사용할 값입니다.
const initialInput: ReviewInput = {
  author: "",
  rating: 5,
  comment: "",
};

// 닉네임, 별점, 내용을 입력받아 해당 영화의 리뷰로 전달합니다.
export default function ReviewForm({ onAddReview }: ReviewFormProps) {
  const [input, setInput] = useState<ReviewInput>(initialInput);
  const [error, setError] = useState("");

  // 빈 값과 공백만 입력한 값은 등록하기 전에 확인합니다.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const author = input.author.trim();
    const comment = input.comment.trim();

    if (author === "" || comment === "") {
      setError("닉네임과 리뷰 내용을 모두 입력해 주세요.");
      return;
    }

    if (!(input.rating >= 1 && input.rating <= 5)) {
      setError("별점은 1점부터 5점까지 선택해 주세요.");
      return;
    }

    onAddReview({ author, rating: input.rating, comment });
    setInput(initialInput);
    setError("");
  }

  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <h2 className="mb-4 text-2xl font-bold">리뷰 작성</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 입력값을 상태에 저장하여 등록한 뒤 폼을 초기화합니다. */}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-gray-300">닉네임</span>
            <input
              type="text"
              value={input.author}
              onChange={(event) => setInput({ ...input, author: event.target.value })}
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-white"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-bold text-gray-300">별점</span>
            <select
              value={input.rating}
              onChange={(event) => setInput({ ...input, rating: Number(event.target.value) })}
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-white"
            >
              <option value={1}>1점</option>
              <option value={2}>2점</option>
              <option value={3}>3점</option>
              <option value={4}>4점</option>
              <option value={5}>5점</option>
            </select>
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-bold text-gray-300">리뷰 내용</span>
          <textarea
            rows={3}
            value={input.comment}
            onChange={(event) => setInput({ ...input, comment: event.target.value })}
            className="w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-white"
          />
        </label>

        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}

        <button
          type="submit"
          className="rounded-lg bg-red-700 px-4 py-2 font-bold text-white hover:bg-red-600"
        >
          리뷰 등록
        </button>
      </form>
    </section>
  );
}
