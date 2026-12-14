import Link from "next/link";
export default function Missing() {
  return (
    <div className="empty">
      <h2>페이지를 찾을 수 없어요.</h2>
      <Link href="/">홈으로 돌아가기</Link>
    </div>
  );
}
