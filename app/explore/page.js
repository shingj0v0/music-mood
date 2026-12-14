"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { useMusic } from "../../components/Shell";
import { Grid, Empty } from "../../components/Music";
import { moods, search } from "../../lib/model.mjs";
export default function Explore() {
  const { songs, favorites } = useMusic();
  const initial = {
    q: "",
    genre: "",
    mood: "",
    liked: false,
    sort: "",
    limit: 12,
  };
  const [f, set] = useState(initial);
  const apply = (patch) => set({ ...f, limit: 12, ...patch });
  const matches = search(songs, f.q, f.genre, f.mood).filter(
    (s) => !f.liked || favorites.includes(s.id),
  );
  if (f.sort) matches.sort((a, b) => a[f.sort].localeCompare(b[f.sort], "ko"));
  return (
    <>
      <h1>음악 탐색</h1>
      <div className="search">
        <Search />
        <input
          type="search"
          aria-label="음악 검색"
          placeholder="곡 제목이나 아티스트를 검색하세요"
          value={f.q}
          onChange={(e) => apply({ q: e.target.value })}
        />
      </div>
      <div className="chips">
        {["", ...new Set(songs.map((s) => s.genre))].map((g) => (
          <button
            className="pill"
            aria-pressed={g === f.genre}
            key={g}
            onClick={() => apply({ genre: g })}
          >
            {g || "전체"}
          </button>
        ))}
      </div>
      <div className="flex filters">
        <select
          aria-label="감정"
          value={f.mood}
          onChange={(e) => apply({ mood: e.target.value })}
        >
          <option value="">모든 감정</option>
          {moods.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <label className="flex">
          <input
            type="checkbox"
            checked={f.liked}
            onChange={() => apply({ liked: !f.liked })}
          />
          좋아요만
        </label>
        <button onClick={() => set(initial)}>초기화</button>
      </div>
      <div className="between section">
        <h2>검색 결과 · {matches.length}곡</h2>
        <select
          aria-label="정렬"
          value={f.sort}
          onChange={(e) => apply({ sort: e.target.value })}
        >
          <option value="">기본순</option>
          <option value="title">제목순</option>
          <option value="artist">아티스트순</option>
        </select>
      </div>
      {matches.length ? (
        <Grid songs={matches.slice(0, f.limit)} />
      ) : (
        <Empty label="필터 초기화" action={() => set(initial)}>
          검색 결과가 없어요.
        </Empty>
      )}
      {matches.length > f.limit && (
        <button
          className="more pill"
          onClick={() => apply({ limit: f.limit + 12 })}
        >
          더 보기
        </button>
      )}
    </>
  );
}
