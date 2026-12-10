type SearchBarProps = {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
};

// 검색창을 입력할 때마다 App의 검색어 상태를 바꿉니다.
export default function SearchBar({ keyword, onKeywordChange }: SearchBarProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-gray-300">영화 제목 검색</span>
      <input
        type="search"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
        placeholder="한글 또는 영어 제목"
        className="w-full rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-white placeholder:text-gray-400 sm:max-w-md"
      />
    </label>
  );
}
