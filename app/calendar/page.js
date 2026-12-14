"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, useMusic } from "../../components/Shell";
import { Face, Selector } from "../../components/Mood";
import { dateKey, moodOf, stats } from "../../lib/model.mjs";
export default function Calendar() {
  const { today, moodHistory, record } = useMusic();
  const [cursor, set] = useState(new Date(today + "T12:00")),
    [day, select] = useState(null);
  const y = cursor.getFullYear(),
    m = cursor.getMonth();
  const start = new Date(y, m, 1).getDay(),
    length = new Date(y, m + 1, 0).getDate();
  const rows = stats(moodHistory, dateKey(cursor).slice(0, 7));
  const n = rows.reduce((t, r) => t + r.count, 0),
    top = rows.filter((r) => r.count === Math.max(...rows.map((v) => v.count)));
  const move = (d) => set(new Date(y, m + d, 1));
  return (
    <>
      <h1>감정 캘린더</h1>
      <div className="calendar">
        <section className="panel">
          <div className="between">
            <button aria-label="이전 달" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <h2>
              {y}년 {m + 1}월
            </h2>
            <button aria-label="다음 달" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
          <div className="days">
            {[..."일월화수목금토"].map((w) => (
              <small key={w}>{w}</small>
            ))}
            {Array.from({ length: start }, (_, i) => (
              <span key={i} />
            ))}
            {Array.from({ length }, (_, i) => {
              const k = dateKey(new Date(y, m, i + 1)),
                face = moodOf(moodHistory[k]);
              return (
                <button
                  key={k}
                  className={k === today ? "current" : ""}
                  aria-label={k + " " + (face?.name || "기록 없음")}
                  disabled={k > today}
                  style={{ background: face?.bg }}
                  onClick={() => select(k)}
                >
                  {i + 1}
                  {face && <Face m={face} />}
                </button>
              );
            })}
          </div>
          <p>날짜를 눌러 감정을 기록하거나 수정할 수 있어요.</p>
        </section>
        <aside className="panel">
          <small>MONTHLY MOOD</small>
          <h2>{n ? "총 " + n + "일의 기록" : "이번 달의 감정"}</h2>
          <p>
            {n
              ? "가장 많이 느낀 감정 · " + top.map((v) => v.name).join(", ")
              : "아직 기록된 감정이 없어요."}
          </p>
          {rows.map((r) => (
            <div className="stat" key={r.id}>
              <div className="between">
                <div className="flex">
                  <Face m={moodOf(r.id)} />
                  {r.name}
                </div>
                {r.count}일 · {n ? Math.round((100 * r.count) / n) : 0}%
              </div>
              <div>
                <i
                  style={{
                    width: (n ? (100 * r.count) / n : 0) + "%",
                    background: r.color,
                  }}
                />
              </div>
            </div>
          ))}
          <button
            className="pill"
            onClick={() => set(new Date(today + "T12:00"))}
          >
            이번 달로 이동
          </button>
        </aside>
      </div>
      {day && (
        <Dialog title={day} close={() => select(null)}>
          <p>이날의 기분은 어땠나요?</p>
          <Selector
            active={moodHistory[day]}
            onSelect={(id) => {
              record(day, id);
              select(null);
            }}
          />
          {moodHistory[day] && (
            <button
              className="pill"
              onClick={() => {
                record(day, null);
                select(null);
              }}
            >
              기록 삭제
            </button>
          )}
        </Dialog>
      )}
    </>
  );
}
