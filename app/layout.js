import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/outfit";
import "./globals.css";
import Shell from "../components/Shell";
export const metadata = {
  title: "MㆍM | MusicㆍMood",
  description:
    "오늘의 감정에 음악을 더하다. 기분에 맞는 음악을 찾고 매일의 감정을 기록하세요.",
};
export default function Layout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
