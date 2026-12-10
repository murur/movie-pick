type SynopsisProps = {
  synopsis: string;
};

// 전달받은 영화의 줄거리를 보여 줍니다.
export default function Synopsis({ synopsis }: SynopsisProps) {
  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <h2 className="mb-4 text-2xl font-bold">줄거리</h2>

      <p className="leading-8 text-gray-300">{synopsis}</p>
    </section>
  );
}
