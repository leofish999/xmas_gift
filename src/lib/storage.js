const KEY = 'xmas-exchange-react-v1';
export const uid = () => Math.random().toString(36).slice(2, 9);

// 第一次打開（或存檔讀不到）時的狀態：禮物牆是空的
export function emptyState() {
  return {
    tab: 'people',
    people: [],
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
    /* 讀不到就從空的禮物牆開始 */
  }
  return emptyState();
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
