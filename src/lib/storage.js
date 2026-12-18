const KEY = 'xmas-exchange-react-v1';

// 每個版本各自存一份名單，互不共用。
// 一般版沿用原本的存檔位置，所以之前加入的人會留在一般版；其他版本各自從空的開始
const keyFor = (version) => (!version || version === 'xmas' ? KEY : `${KEY}-${version}`);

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

export function loadState(version) {
  try {
    const raw = localStorage.getItem(keyFor(version));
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
export function saveState(state, version) {
  try {
    localStorage.setItem(keyFor(version), JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
