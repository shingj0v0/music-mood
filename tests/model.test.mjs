import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import songs from "../public/data/music.json" with { type: "json" };
import {
  moods,
  search,
  recommend,
  dateKey,
  changeSongs,
  stats,
  displayTime,
} from "../lib/model.mjs";
test("음악 ID와 커버, 재생 시간", () => {
  assert.equal(new Set(songs.map((s) => s.id)).size, songs.length);
  for (const s of songs) {
    assert.ok(existsSync("public/covers/" + s.id + ".svg"));
    assert.ok(s.duration > 0);
  }
  assert.equal(displayTime(183), "3:03");
});
test("감정별 추천과 새로고침", () => {
  for (const { id } of moods) {
    const set = recommend(songs, id);
    assert.equal(set.length, 8);
    assert.ok(set.every((s) => s.moods.includes(id)));
    assert.ok(recommend(songs, id, 8).every((s) => !set.includes(s)));
  }
  assert.deepEqual(recommend([], null), []);
});
test("공백, 대소문자 및 복합 검색", () => {
  assert.equal(search(songs, "아이 유", "발라드", "calm")[0].title, "밤편지");
  assert.equal(search(songs, "BLUEming")[0].artist, "아이유");
  assert.deepEqual(search(songs, "미등록곡"), []);
});
test("윤일과 월 경계, 같은 날 감정 수정", () => {
  const day = dateKey(new Date(2024, 1, 29));
  assert.equal(day, "2024-02-29");
  const records = { [day]: "sad", "2024-03-01": "sad" };
  records[day] = "happy";
  assert.deepEqual(
    stats(records, "2024-02").map((r) => r.count),
    [1, 0, 0, 0, 0, 0],
  );
});
test("원본을 변경하지 않고 추가와 삭제", () => {
  const p = { ids: [1] };
  const next = changeSongs(p, 2);
  assert.deepEqual(next.ids, [1, 2]);
  assert.deepEqual(changeSongs(next, 2), p);
  assert.deepEqual(p.ids, [1]);
});
