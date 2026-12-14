"use client";
import { useState } from "react";
import { Shuffle, CalendarDays } from "lucide-react";
import { useMusic } from "../components/Shell";
import { HeroArt, Selector } from "../components/Mood";
import { Grid, Tracks } from "../components/Music";
import { recommend } from "../lib/model.mjs";
import styles from "./home.module.css";
export default function Home() {
  const { songs, mood, record, today, favorites } = useMusic();
  const [offset, setOffset] = useState(0);
  const picks = recommend(songs, mood?.id, offset);
  return (
    <>
      <section className={styles.hero}>
        <HeroArt />
        <div className={styles.copy}>
          <div className="flex">
            <CalendarDays size={16} />
            {new Date(today + "T12:00").toLocaleDateString("ko-KR", {
              month: "long",
              day: "numeric",
              weekday: "long",
            })}
          </div>
          <h1>
            {mood ? "오늘의 감정은 " + mood.name : "오늘은 어떤 기분인가요?"}
          </h1>
          <p>
            {mood?.message || "기분을 선택하면 어울리는 음악을 골라 드릴게요."}
          </p>
        </div>
      </section>
      <Selector
        active={mood?.id}
        onSelect={(id) => {
          record(today, id);
          setOffset(0);
        }}
      />
      <div className="between section">
        <h2>{mood ? mood.name + "에 어울리는 음악" : "오늘의 추천 음악"}</h2>
        <button className="pill" onClick={() => setOffset((n) => n + 8)}>
          <Shuffle size={16} />
          다시 추천
        </button>
      </div>
      <Grid songs={picks} />
      {!!favorites.length && (
        <>
          <h2 className="section">최근 좋아한 음악</h2>
          <Tracks
            items={favorites
              .map((id) => songs.find((s) => s.id === id))
              .filter(Boolean)
              .slice(0, 4)}
          />
        </>
      )}
    </>
  );
}
