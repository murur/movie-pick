import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

// 출연진 배열을 카드로 보여 주고, 비어 있으면 안내합니다.
export default function CastList({ cast }: CastListProps) {
  return (
    <section className="rounded-xl bg-gray-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">출연진</h2>

      {cast.length === 0 ? (
        <p className="text-gray-400">등록된 출연진이 없습니다.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* 출연진마다 순서, 배우 이름, 배역을 표시합니다. */}
          {cast.map((member, index) => (
            <div key={`${member.name}-${member.role}`} className="rounded-lg bg-gray-800 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-700 text-xl">
                {index < 9 ? "0" : ""}{index + 1}
              </div>

              <h3 className="text-lg font-bold">{member.name}</h3>
              <p className="mt-2 text-gray-400">{member.role}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
