const KEY = 'xmas-exchange-react-v1';
export const uid = () => Math.random().toString(36).slice(2, 9);

export function sampleState() {
  const list = [
    ['小明', '手沖咖啡組'],
    ['阿華', '多人派對桌遊'],
    ['美玲', '香氛蠟燭禮盒'],
    ['志豪', '磁吸行動電源'],
    ['怡君', '2027 手帳＋貼紙'],
    ['建宏', '日本零食大禮包'],
  ];
  return {
    tab: 'people',
    sample: true,
    people: list.map(([name, gift]) => ({ id: uid(), name, gift })),
    pairs: null,
    seen: {},
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.people)) {
        // 舊資料裡的照片已不再使用，讀取時丟掉以釋放空間
        s.people = s.people.map(({ id, name, gift, place }) => ({ id, name, gift, place: place || '' }));
        return s;
      }
    }
  } catch {
    /* 讀不到就用示範資料 */
  }
  return sampleState();
}

// 回傳 true 代表成功，false 代表空間不足等錯誤
export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
