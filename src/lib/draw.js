// 抽籤：每人帶一份、抽一份。
// 回傳 { giverId: receiverId }，代表 giver 帶來的禮物給 receiver。
// 保證：沒人抽到自己的禮物。
// 找不到可行配對時回傳 null。
export function drawPairs(people, maxTries = 5000) {
  const ids = people.map((p) => p.id);

  for (let t = 0; t < maxTries; t++) {
    const receivers = shuffle(ids);
    const ok = ids.every((giver, i) => giver !== receivers[i]);
    if (ok) return Object.fromEntries(ids.map((g, i) => [g, receivers[i]]));
  }
  return null;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 找出某人抽中的禮物是誰帶來的
export const giverFor = (pairs, people, receiverId) =>
  people.find((p) => pairs?.[p.id] === receiverId);
