"use client";
import Link from "next/link";
import { Heart, Plus, Disc3, Music2 } from "lucide-react";
import { useMusic } from "./Shell";
import { displayTime } from "../lib/model.mjs";

export function Cover({ song }) {
  return (
    <div
      className="cover"
      style={{ backgroundImage: "url(/covers/" + song.id + ".svg)" }}
    >
      <span>{song.artist}</span>
    </div>
  );
}
export function Actions({ song }) {
  const { favorites, save, open } = useMusic();
  const liked = favorites.includes(song.id);
  return (
    <div className="actions">
      <button
        aria-label={song.title + " 좋아요"}
        aria-pressed={liked}
        onClick={() =>
          save(
            "favorites",
            liked
              ? favorites.filter((id) => id !== song.id)
              : [song.id, ...favorites],
            liked ? "좋아요를 해제했어요." : "좋아하는 음악에 저장했어요.",
          )
        }
      >
        <Heart fill={liked ? "currentColor" : "none"} />
      </button>
      <button
        aria-label={song.title + " 플레이리스트에 추가"}
        onClick={() => open({ mode: "add", song })}
      >
        <Plus />
      </button>
    </div>
  );
}
export function Empty({
  children,
  href = "/explore",
  label = "음악 탐색",
  action,
}) {
  return (
    <div className="empty">
      <Disc3 size={40} />
      <h3>{children}</h3>
      {action ? (
        <button className="primary" onClick={action}>
          {label}
        </button>
      ) : (
        <Link className="primary" href={href}>
          {label}
        </Link>
      )}
    </div>
  );
}
export function Grid({ songs }) {
  return songs.length ? (
    <div className="grid">
      {songs.map((song) => (
        <article key={song.id}>
          <Link href={"/music/" + song.id}>
            <Cover song={song} />
            <strong title={song.title}>{song.title}</strong>
            <small>{song.artist}</small>
          </Link>
          <Actions song={song} />
        </article>
      ))}
    </div>
  ) : (
    <Empty>표시할 음악이 없어요.</Empty>
  );
}
export function ListCover({ list }) {
  const { songs } = useMusic();
  const covers = list.ids
    .map((id) => songs.find((s) => s.id === id))
    .filter(Boolean)
    .slice(0, 4);
  return (
    <div className="listcover" style={{ background: list.color }}>
      {covers.length ? (
        covers
          .slice(0, covers.length === 4 ? 4 : 1)
          .map((s) => <Cover key={s.id} song={s} />)
      ) : (
        <Music2 size={54} />
      )}
    </div>
  );
}
export function Tracks({ items, remove }) {
  return items.map((s) => (
    <div className="track" key={s.id}>
      <Link href={"/music/" + s.id}>
        <Cover song={s} />
        <div>
          <strong>{s.title}</strong>
          <small>{s.artist}</small>
        </div>
      </Link>
      <span>{displayTime(s.duration)}</span>
      <Actions song={s} />
      {remove && <button onClick={() => remove(s.id)}>제거</button>}
    </div>
  ));
}
