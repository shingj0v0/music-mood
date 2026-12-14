"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Compass,
  Library,
  CalendarDays,
  AudioLines,
  X,
  Plus,
  Check,
} from "lucide-react";
import { dateKey, moodOf, moods, changeSongs } from "../lib/model.mjs";
import Loading from "../app/loading";
const Context = createContext(null);
export const useMusic = () => useContext(Context);
const nav = [
  ["/", "홈", House],
  ["/explore", "음악 탐색", Compass],
  ["/library", "보관함", Library],
  ["/calendar", "감정 캘린더", CalendarDays],
];
const initial = { favorites: [], playlists: [], moodHistory: {} };

export default function Shell({ children }) {
  const path = usePathname();
  const [songs, setSongs] = useState(null),
    [failed, setFailed] = useState(false);
  const [data, setData] = useState(initial),
    [ready, setReady] = useState(false);
  const [today, setToday] = useState(""),
    [modal, open] = useState(null),
    [msg, setMsg] = useState("");
  const timer = useRef();
  function notify(message) {
    clearTimeout(timer.current);
    setMsg(message);
    timer.current = setTimeout(() => setMsg(""), 2100);
  }
  useEffect(() => {
    const tick = () => setToday(dateKey(new Date()));
    tick();
    const clock = setInterval(tick, 15000);
    window.addEventListener("focus", tick);
    const restored = { ...initial };
    try {
      for (const k of Object.keys(initial)) {
        const v = JSON.parse(localStorage.getItem("mm_" + k));
        if (
          v &&
          typeof v === "object" &&
          Array.isArray(v) === Array.isArray(initial[k])
        )
          restored[k] = v;
      }
    } catch {
      notify("기록을 불러오지 못했어요. 브라우저 설정을 확인해 주세요.");
    }
    setData(restored);
    setReady(true);
    return () => {
      clearInterval(clock);
      window.removeEventListener("focus", tick);
      clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    const abort = new AbortController();
    fetch("/data/music.json", { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((rows) => {
        if (!Array.isArray(rows)) throw Error();
        setSongs(rows);
      })
      .catch(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
    return () => abort.abort();
  }, []);
  useEffect(() => {
    open(null);
  }, [path]);
  function save(key, value, message) {
    setData((old) => ({ ...old, [key]: value }));
    try {
      localStorage.setItem("mm_" + key, JSON.stringify(value));
      if (message) notify(message);
    } catch {
      notify("저장 공간을 확인해 주세요. 변경 내용은 이 화면에서만 유지돼요.");
    }
  }
  const mood = moodOf(data.moodHistory[today]);
  function record(day, id) {
    const next = { ...data.moodHistory };
    if (id) next[day] = id;
    else delete next[day];
    save("moodHistory", next, id ? "감정을 기록했어요." : "기록을 삭제했어요.");
  }
  function updateList(list, message) {
    const exists = data.playlists.some((p) => p.id === list.id);
    save(
      "playlists",
      exists
        ? data.playlists.map((p) => (p.id === list.id ? list : p))
        : [list, ...data.playlists],
      message,
    );
  }
  return (
    <Context.Provider
      value={{
        ...data,
        save,
        songs,
        today,
        mood,
        record,
        open,
        updateList,
        notify,
      }}
    >
      <div
        className="site"
        style={{
          "--tint": mood?.bg || "#ebe5ff",
          "--accent": mood?.color || "#ad90ff",
        }}
      >
        <header>
          <div className="wrap bar">
            <Link href="/" className="logo" aria-label="MㆍM 홈">
              M<span>•</span>M
            </Link>
            <nav>
              {nav.map(([url, label, Icon]) => (
                <Link
                  key={url}
                  href={url}
                  aria-current={
                    path === url ||
                    (url === "/library" && path.startsWith("/playlist"))
                      ? "page"
                      : undefined
                  }
                >
                  <Icon size={18} />
                  {label}
                </Link>
              ))}
            </nav>
            <Link className="today" href="/calendar">
              <AudioLines size={19} />
              {mood ? "오늘의 감정 · " + mood.name : "Music & Mood"}
            </Link>
          </div>
        </header>
        <main className="wrap">
          {failed ? (
            <div className="empty">
              <h2>음악을 불러오지 못했어요.</h2>
              <button className="primary" onClick={() => location.reload()}>
                다시 시도
              </button>
            </div>
          ) : !ready || !songs ? (
            <Loading />
          ) : (
            children
          )}
        </main>
        <footer className="wrap">
          MㆍM　 /　 Music & Mood <span>기록은 이 브라우저에 저장돼요.</span>
        </footer>
        {modal && <ListDialog key={modal.mode} {...modal} />}
        {msg && (
          <div role="status" className="toast">
            {msg}
          </div>
        )}
      </div>
    </Context.Provider>
  );
}
export function Dialog({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <div className="between">
          <h2>{title}</h2>
          <button aria-label="닫기" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function ListDialog({ mode, list, song }) {
  const { open, playlists, updateList } = useMusic();
  const [color, setColor] = useState(list?.color || moods[4].color);
  const [err, setErr] = useState("");
  const close = () => open(null);
  if (mode === "add")
    return (
      <Dialog title="플레이리스트에 추가" close={close}>
        <p>
          {song.title} · {song.artist}
        </p>
        {playlists.map((p) => {
          const has = p.ids.includes(song.id);
          return (
            <button
              className="choice"
              key={p.id}
              disabled={has}
              onClick={() => {
                updateList(changeSongs(p, song.id), "음악을 추가했어요.");
                close();
              }}
            >
              {p.name}
              {has ? <Check /> : <Plus />}
            </button>
          );
        })}
        <button className="primary" onClick={() => open({ mode: "new", song })}>
          <Plus />새 플레이리스트
        </button>
      </Dialog>
    );
  function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget),
      name = form.get("name").trim();
    if (!name) return setErr("이름을 입력해 주세요.");
    if (playlists.some((p) => p.name === name && p.id !== list?.id))
      return setErr("같은 이름이 있어요.");
    updateList(
      {
        id: list?.id || crypto.randomUUID(),
        ids: list?.ids || (song ? [song.id] : []),
        name,
        color,
        description: form.get("description").trim(),
      },
      "플레이리스트를 저장했어요.",
    );
    close();
  }
  return (
    <Dialog
      title={list ? "플레이리스트 수정" : "새 플레이리스트"}
      close={close}
    >
      <form onSubmit={submit}>
        <label>
          이름
          <input
            name="name"
            placeholder="예) 새벽 산책"
            defaultValue={list?.name}
            maxLength={32}
            required
          />
        </label>
        <label>
          설명 (선택)
          <input
            name="description"
            defaultValue={list?.description}
            maxLength={90}
          />
        </label>
        <p>대표 색상</p>
        <div className="flex">
          {moods.map((m) => (
            <button
              type="button"
              className="swatch"
              key={m.id}
              aria-label={m.name + " 색상"}
              style={{ background: m.color }}
              onClick={() => setColor(m.color)}
            >
              {color === m.color && <Check size={18} />}
            </button>
          ))}
        </div>
        {err && <p role="alert">{err}</p>}
        <button className="primary">저장하기</button>
      </form>
    </Dialog>
  );
}
