export default function Loading() {
  return (
    <div className="skeleton" role="status" aria-label="불러오는 중">
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}
