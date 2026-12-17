// 회색 이름 + 진한 값 형식의 정보 표.
// 값이 비어 있으면 "입력 예정"으로 표시한다.
export default function MetaTable({
  rows,
  className = "",
}: {
  rows: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <dl className={`meta ${className}`}>
      {rows.map((r) => (
        <div className="meta-row" key={r.label}>
          <dt>{r.label}</dt>
          <dd className={r.value ? "" : "placeholder"}>
            {r.value || "입력 예정"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
