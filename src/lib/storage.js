import { fakeGiftImage } from './image.js';

const KEY = 'xmas-exchange-react-v1';
export const uid = () => Math.random().toString(36).slice(2, 9);

export function sampleState() {
  const list = [
    ['小明', '手沖咖啡組', '#165741'],
    ['阿華', '多人派對桌遊', '#2b6cb0'],
    ['美玲', '香氛蠟燭禮盒', '#7b3f98'],
    ['志豪', '磁吸行動電源', '#975a16'],
    ['怡君', '2027 手帳＋貼紙', '#d0544a'],
    ['建宏', '日本零食大禮包', '#2f855a'],
  ];
  return {
    tab: 'people',
    sample: true,
    people: list.map(([name, gift, bg]) => ({
      id: uid(),
      name,
      gift,
      photo: fakeGiftImage(gift, bg),
    })),
    pairs: null,
    seen: {},
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.people)) return s;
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
