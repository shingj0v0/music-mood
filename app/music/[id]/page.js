"use client";
import { useParams } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { useMusic } from "../../../components/Shell";
import { Cover, Actions, Grid, Empty } from "../../../components/Music";
import { moodOf, displayTime } from "../../../lib/model.mjs";
export default function Detail() {
  const { id } = useParams(),
    { songs } = useMusic();
  const s = songs.find((t) => String(t.id) === id);
  if (!s) return <Empty>음악을 찾을 수 없어요.</Empty>;
  const related = songs.filter(
    (t) => t !== s && t.moods.some((m) => s.moods.includes(m)),
  );
  return (
    <>
      <section className="detail">
        <Cover song={s} />
        <div>
          <small>
            {s.genre}　·　{displayTime(s.duration)}
          </small>
          <h1>{s.title}</h1>
          <h2>{s.artist}</h2>
          <p>{s.album}</p>
          <div className="flex">
            {s.moods.map((id) => (
              <span
                className="tag"
                key={id}
                style={{ background: moodOf(id).bg }}
              >
                {moodOf(id).name}
              </span>
            ))}
          </div>
          <div className="flex controls">
            <a
              className="primary"
              target="_blank"
              rel="noreferrer"
              href={
                "https://www.youtube.com/results?search_query=" +
                encodeURIComponent(s.artist + " " + s.title + " official audio")
              }
            >
              YouTube에서 찾기
              <ExternalLink size={17} />
            </a>
            <Actions song={s} />
          </div>
        </div>
      </section>
      <h2 className="section">비슷한 분위기의 음악</h2>
      <Grid songs={related.slice(0, 4)} />
    </>
  );
}
