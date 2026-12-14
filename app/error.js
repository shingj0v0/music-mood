"use client";
export default function ErrorPage({ reset }) {
  return (
    <div className="empty">
      화면을 표시할 수 없어요. <button onClick={reset}>다시 시도</button>
    </div>
  );
}
