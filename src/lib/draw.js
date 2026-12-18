// 抽籤：每人帶一份、抽一份。
// 回傳 { giverId: receiverId }，代表 giver 帶來的禮物給 receiver。
// 保證：沒人抽到自己的禮物。
// 找不到可行配對時回傳 null。
// opposite：聯誼版，禮物一定送給異性（男生的禮物給女生、女生的禮物給男生）
export function drawPairs(people, { opposite = false, maxTries = 5000 } = {}) {
  if (opposite) return drawOpposite(people);
  const ids = people.map((p) => p.id);

  for (let t = 0; t < maxTries; t++) {
    const receivers = shuffle(ids);
    const ok = ids.every((giver, i) => giver !== receivers[i]);
    if (ok) return Object.fromEntries(ids.map((g, i) => [g, receivers[i]]));
  }
  return null;
}

// 異性配對：每個女生剛好收到一份男生的禮物、每個男生剛好收到一份女生的禮物，
// 所以男女人數一定要一樣多，否則回傳 null。性別不同，自然不會抽到自己的禮物。
function drawOpposite(people) {
  const men = people.filter((p) => p.gender === 'm').map((p) => p.id);
  const women = people.filter((p) => p.gender === 'f').map((p) => p.id);
  if (men.length === 0 || men.length !== women.length || men.length + women.length !== people.length) return null;
  const toWomen = shuffle(women);
  const toMen = shuffle(men);
  return Object.fromEntries([...men.map((g, i) => [g, toWomen[i]]), ...women.map((g, i) => [g, toMen[i]])]);
}

// 異性配對前的人數檢查，回傳 { men, women, ok }
export function genderCount(people) {
  const men = people.filter((p) => p.gender === 'm').length;
  const women = people.filter((p) => p.gender === 'f').length;
  return { men, women, ok: men > 0 && men === women };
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
