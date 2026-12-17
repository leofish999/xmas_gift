import { useEffect, useState } from 'react';
import Snow from './Snow.jsx';

// 顯示成「2026/12/25 20:00」
const fmt = (d) =>
  `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

function useCountdown() {
  // useState / useEffect 只能在元件或自訂 hook 裡面呼叫
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // 倒數到 12/25 晚上 8 點；時間到後顯示「聖誕快樂」到當天午夜，之後改倒數明年
  const y = now.getFullYear();
  let target = new Date(y, 11, 25, 20);
  if (now >= new Date(y, 11, 26)) target = new Date(y + 1, 11, 25, 20);
  const ms = Math.max(0, target - now);
  return {
    target: fmt(target),
    isToday: ms === 0,
    parts: [
      [Math.floor(ms / 864e5), '天'],
      [Math.floor(ms / 36e5) % 24, '時'],
      [Math.floor(ms / 6e4) % 60, '分'],
      [Math.floor(ms / 1e3) % 60, '秒'],
    ],
  };
}

export default function Hero() {
  const { target, isToday, parts } = useCountdown();
  return (
    <header className="hero">
      <Snow />
      <div className="wrap">
        <div>
          <h1>聖誕交換<del>垃圾</del>禮物</h1>
          <ul className="comments" aria-label="大家的留言">
            {/* {COMMENTS.map((c) => (
              <li key={c.who}>
                <b>{c.who}</b>
                {c.text}
              </li>
            ))} */}
              <li >
                <b>交換禮物衛冕冠軍的媽媽</b>
                <p>你的房間好亂，簡直跟福德坑一樣。難怪可以一直獲選交換<del>垃圾</del>禮物的冠軍</p>
              </li>
              <li >
                <b>喜歡交換禮物的小美</b>
                <p>交換禮物的地點都可以，但是我覺得垃圾場比較好，比較好拿我想送的禮物</p>
              </li>
          </ul>
          <p>禮物不重要，心意最重要，<del>只要不要是垃圾就好</del>・{target}・準時開獎</p>
          <div className="cd" aria-label="距離聖誕節倒數">
            {isToday ? (
              <div>
                <b>🎄</b>
                <span>聖誕快樂</span>
              </div>
            ) : (
              parts.map(([v, l]) => (
                <div key={l}>
                  <b>{String(v).padStart(2, '0')}</b>
                  <span>{l}</span>
                </div>
              ))
            )}
          </div>
        </div>
        <Tree />
      </div>
    </header>
  );
}

function Tree() {
  return (
    <svg className="tree" viewBox="0 0 240 260" aria-hidden="true">
      <polygon points="120,18 196,128 44,128" fill="#1f7a55" />
      <polygon points="120,58 212,188 28,188" fill="#196b4a" />
      <polygon points="120,104 226,236 14,236" fill="#145c3f" />
      <rect x="106" y="236" width="28" height="20" fill="#6b4226" />
      <polygon
        points="120,2 126,16 141,16 129,25 134,40 120,31 106,40 111,25 99,16 114,16"
        fill="#e9b949"
      />
      <g fill="#c8102e">
        <circle cx="96" cy="112" r="7" />
        <circle cx="150" cy="160" r="7" />
        <circle cx="78" cy="212" r="7" />
        <circle cx="170" cy="220" r="7" />
      </g>
      <g fill="#e9b949">
        <circle cx="140" cy="96" r="5" />
        <circle cx="92" cy="168" r="5" />
        <circle cx="128" cy="206" r="5" />
      </g>
      <path
        d="M62 128 Q120 150 178 128 M48 188 Q120 214 196 188"
        stroke="#f7f3ea"
        strokeWidth="3"
        fill="none"
        opacity=".7"
      />
    </svg>
  );
}
