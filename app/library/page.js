"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useMusic } from "../../components/Shell";
import { Grid, ListCover, Empty } from "../../components/Music";
export default function Library() {
  const { songs, playlists, favorites, open } = useMusic();
  const [liked, setLiked] = useState(false);
  const create = () => open({ mode: "new" });
  return (
    <>
      <h1>보관함</h1>
      <div className="between tabs">
        <div className="flex">
          <button
            aria-pressed={!liked}
            className="pill"
            onClick={() => setLiked(false)}
          >
            플레이리스트 {playlists.length}
          </button>
          <button
            aria-pressed={liked}
            className="pill"
            onClick={() => setLiked(true)}
          >
            좋아요 {favorites.length}
          </button>
        </div>
        {!liked && (
          <button className="primary" onClick={create}>
            <Plus size={18} />새 플레이리스트
          </button>
        )}
      </div>
      {liked ? (
        favorites.length ? (
          <Grid
            songs={favorites
              .map((id) => songs.find((s) => s.id === id))
              .filter(Boolean)}
          />
        ) : (
          <Empty>아직 좋아하는 음악이 없어요.</Empty>
        )
      ) : playlists.length ? (
        <div className="grid">
          {playlists.map((list) => (
            <Link key={list.id} href={"/playlist/" + list.id}>
              <ListCover list={list} />
              <strong>{list.name}</strong>
              <small>{list.ids.length}곡</small>
            </Link>
          ))}
        </div>
      ) : (
        <Empty action={create} label="만들기">
          첫 플레이리스트를 만들어 보세요.
        </Empty>
      )}
    </>
  );
}
