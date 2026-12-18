// 開獎時間：頁首可以選，開獎頁會顯示。存在這台裝置的瀏覽器裡。
const KEY = 'xmas-exchange-target';

// 顯示成「2026/12/25 20:00」
export const formatTarget = (value) => {
  const d = new Date(value);
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

// 只顯示日期「2026/12/25」
export const formatTargetDate = (value) => {
  const d = new Date(value);
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
};

// <input type="datetime-local"> 用的格式「2026-12-25T20:00」（本地時間）
const toInput = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

// 預設：今年 12/25 晚上 8 點，過了 12/25 就用明年
function defaultTarget() {
  const now = new Date();
  const y = now.getFullYear();
  return toInput(now >= new Date(y, 11, 26) ? new Date(y + 1, 11, 25, 20) : new Date(y, 11, 25, 20));
}

export function loadTarget() {
  const saved = localStorage.getItem(KEY);
  return saved && !isNaN(new Date(saved)) ? saved : defaultTarget();
}

export function saveTarget(value) {
  localStorage.setItem(KEY, value);
}
