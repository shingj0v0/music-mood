"use client";
import Link from "next/link";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMusic, Dialog } from "../../../components/Shell";
import { Tracks, ListCover, Empty } from "../../../components/Music";
import { changeSongs } from "../../../lib/model.mjs";
export default function Playlist() {
  const { id } = useParams(),
    router = useRouter();
  const { playlists, songs, save, open, updateList } = useMusic();
  const [confirm, setConfirm] = useState(false);
  const list = playlists.find((p) => p.id === id);
  if (!list)
    return (
      <Empty href="/library" label="보관함">
        이 브라우저에 저장된 목록이 없어요.
      </Empty>
    );
  const items = list.ids
    .map((id) => songs.find((s) => s.id === id))
    .filter(Boolean);
  const time = items.reduce((n, s) => n + s.duration, 0);
  function erase() {
    save(
      "playlists",
      playlists.filter((p) => p !== list),
      "목록을 삭제했어요.",
    );
    router.replace("/library");
  }
  return (
    <>
      <section className="detail">
        <ListCover list={list} />
        <div>
          <small>PLAYLIST</small>
          <h1>{list.name}</h1>
          <p>{list.description}</p>
          <b>
            {items.length}곡　·　{Math.floor(time / 60)}분 {time % 60}초
          </b>
          <div className="flex controls">
            <Link href="/explore" className="primary">
              음악 추가
            </Link>
            <button
              className="pill"
              onClick={() => open({ mode: "edit", list })}
            >
              수정
            </button>
            <button className="pill" onClick={() => setConfirm(true)}>
              삭제
            </button>
          </div>
        </div>
      </section>
      <h2 className="section">수록곡</h2>
      {items.length ? (
        <Tracks
          items={items}
          remove={(id) =>
            updateList(changeSongs(list, id), "목록에서 제거했어요.")
          }
        />
      ) : (
        <Empty>탐색에서 곡의 + 버튼을 눌러 추가하세요.</Empty>
      )}
      {confirm && (
        <Dialog
          title="플레이리스트를 삭제할까요?"
          close={() => setConfirm(false)}
        >
          <p>삭제한 목록은 복구할 수 없어요.</p>
          <button className="primary" onClick={erase}>
            삭제하기
          </button>
        </Dialog>
      )}
    </>
  );
}
