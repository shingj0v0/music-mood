export const moods = [
  [
    "happy",
    "행복",
    "#ffcf50",
    "#ffefbc",
    "오늘의 행복을 조금 더 오래 간직해 봐요.",
  ],
  [
    "sad",
    "슬픔",
    "#8fc4ff",
    "#dceaff",
    "지친 마음을 잠시 쉬게 해 줄 노래예요.",
  ],
  ["calm", "평온", "#84dbb5", "#d7f4e3", "지금 이 순간의 여유를 즐겨 보세요."],
  [
    "angry",
    "화남",
    "#ff886c",
    "#ffe1d7",
    "복잡한 마음을 음악과 함께 날려 보세요.",
  ],
  [
    "lonely",
    "외로움",
    "#b9a2fb",
    "#e6defe",
    "조용히 곁을 채워 줄 음악을 골랐어요.",
  ],
  [
    "excited",
    "설렘",
    "#ffa6c8",
    "#ffe0ef",
    "두근거리는 오늘을 음악으로 남겨 보세요.",
  ],
].map(([id, name, color, bg, message]) => ({ id, name, color, bg, message }));
export const moodOf = (id) => moods.find((m) => m.id === id);
export const dateKey = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export const displayTime = (n) =>
  Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
export function recommend(songs, mood, offset = 0, count = 8) {
  const pool = songs.filter((s) => !mood || s.moods.includes(mood));
  return pool.slice(0, count).map((_, i) => pool[(i + offset) % pool.length]);
}
export function search(songs, q, genre, mood) {
  const norm = (s) => s.toLowerCase().replace(/\s/g, "");
  return songs.filter(
    (s) =>
      (!genre || genre === s.genre) &&
      (!mood || s.moods.includes(mood)) &&
      norm(s.title + " " + s.artist).includes(norm(q)),
  );
}
export function stats(records, month) {
  const ids = Object.keys(records)
    .filter((k) => k.startsWith(month + "-"))
    .map((k) => records[k]);
  return moods.map((m) => ({
    ...m,
    count: ids.filter((id) => id === m.id).length,
  }));
}
export function changeSongs(list, id) {
  return {
    ...list,
    ids: list.ids.includes(id)
      ? list.ids.filter((i) => i !== id)
      : [...list.ids, id],
  };
}
